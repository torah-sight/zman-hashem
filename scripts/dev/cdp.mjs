// Drives headless Chrome over the DevTools protocol with real input events, for checking a build the way
// a visitor uses it: clicks and taps, a narrow phone viewport, a slow network, screenshots.
//   node scripts/dev/cdp.mjs <url> '<steps as a JSON array>' [chrome flags...]
// Steps, one object each:
//   {"eval": "js"}                 evaluate in the page and print the result
//   {"wait": ms}                   pause
//   {"click": "css"}               mouse click in the middle of the element
//   {"tap": "css"}                 touch tap in the middle of the element
//   {"reload": "url"}              navigate again
//   {"viewport": [w, h, mobile]}   set the viewport; mobile 1 emulates a phone
//   {"throttle": bytesPerSecond}   limit the network
//   {"net": "url part"}            from now on, log the requests whose URL contains this
//   {"shot": "file.png", "full": 1}  screenshot; full captures the whole page
// Chrome is found in the usual places; set CHROME_PATH to use another build.
import {execFileSync, spawn} from 'node:child_process';
import {existsSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {setTimeout as sleep} from 'node:timers/promises';

/** Environment variables that name a folder with `Google/Chrome/Application` on Windows. */
const WINDOWS_ROOTS = ['ProgramFiles', 'ProgramFiles(x86)', 'LOCALAPPDATA'];

/** Chrome locations on macOS and Linux. */
const UNIX_PLACES = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
];

/** How long a page gets to settle after a navigation, milliseconds. */
const SETTLE_MS = 2500;

/**
 * The value of an environment variable, or an empty string.
 *
 * @param name - variable name
 */
function envValue(name) {
    return process.env[name] ?? '';
}

/**
 * Where Chrome sits under a Windows program folder.
 *
 * @param root - program folder
 */
function chromeUnder(root) {
    return path.join(root, 'Google', 'Chrome', 'Application', 'chrome.exe');
}

/**
 * Tells whether a path names an existing file.
 *
 * @param file - path, possibly empty
 */
function isInstalled(file) {
    return file !== '' && existsSync(file);
}

/**
 * Finds the Chrome executable.
 *
 * @returns path to Chrome
 */
function findChrome() {
    const roots = WINDOWS_ROOTS.map(envValue).filter(Boolean);
    const found = [envValue('CHROME_PATH'), ...roots.map(chromeUnder), ...UNIX_PLACES].find(isInstalled);
    if (found === undefined) {
        throw new Error('Chrome not found: set CHROME_PATH to its executable');
    }
    return found;
}

/**
 * Starts headless Chrome with a throwaway profile and a debugging port.
 *
 * @param flags - extra Chrome flags
 */
function launchChrome(flags) {
    const port = 9300 + Math.floor(Math.random() * 500);
    const profile = mkdtempSync(path.join(os.tmpdir(), 'cdp-profile-'));
    const args = ['--headless=new', '--disable-gpu', '--no-first-run', `--remote-debugging-port=${port}`];
    const all = [...args, `--user-data-dir=${profile}`, ...flags, 'about:blank'];
    const child = spawn(findChrome(), all, {stdio: 'ignore'});
    return {child, port, profile};
}

/**
 * Stops Chrome by its own process id and removes the profile.
 *
 * @param chrome - what {@link launchChrome} returned
 */
function stopChrome(chrome) {
    const pid = String(chrome.child.pid);
    try {
        if (process.platform === 'win32') {
            execFileSync('taskkill', ['/F', '/T', '/PID', pid], {stdio: 'ignore'});
        } else {
            chrome.child.kill();
        }
        rmSync(chrome.profile, {recursive: true, force: true, maxRetries: 5, retryDelay: 200});
    } catch {
        // Chrome is gone, or still holds a file of the profile; the temp folder is cleaned by the system.
    }
}

/**
 * Tells whether a debugging target is a page.
 *
 * @param target - target description
 */
function isPage(target) {
    return target.type === 'page';
}

/**
 * Waits for Chrome to offer a page to attach to.
 *
 * @param port - debugging port
 * @returns WebSocket address of the page
 */
async function waitForPage(port) {
    for (let attempt = 0; attempt < 50; attempt += 1) {
        await sleep(200);
        try {
            const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
            const page = targets.find(isPage);
            if (page !== undefined) {
                return page.webSocketDebuggerUrl;
            }
        } catch {
            // Chrome is not listening yet.
        }
    }
    throw new Error('Chrome did not open a page');
}

/**
 * The value of a header, whatever the case of its name; `-` when absent.
 *
 * @param headers - header map
 * @param name - header name
 */
function header(headers, name) {
    const found = Object.entries(headers).find(([key]) => key.toLowerCase() === name.toLowerCase());
    return found === undefined ? '-' : found[1];
}

/**
 * Notes the network events of the watched requests.
 *
 * @param session - the session
 * @param method - event name
 * @param params - event data
 */
function recordNetwork(session, method, params) {
    const {part, ids} = session.watch;
    const id = params.requestId;
    if (method === 'Network.requestWillBeSent' && part !== '' && params.request.url.includes(part)) {
        ids.add(id);
        session.lines.push(`net #${id} send range=${header(params.request.headers, 'Range')}`);
    } else if (ids.has(id) && method === 'Network.responseReceived') {
        const {response} = params;
        const cache = `disk=${response.fromDiskCache} sw=${response.fromServiceWorker}`;
        const range = header(response.headers, 'Content-Range');
        const control = header(response.headers, 'Cache-Control');
        session.lines.push(`net #${id} ${response.status} ${cache} cr=${range} cc=${control}`);
    } else if (ids.has(id) && method === 'Network.loadingFinished') {
        session.lines.push(`net #${id} done bytes=${params.encodedDataLength}`);
    } else if (ids.has(id) && method === 'Network.loadingFailed') {
        session.lines.push(`net #${id} failed ${params.errorText} canceled=${params.canceled}`);
    }
}

/**
 * The text of one console argument.
 *
 * @param arg - remote object of the argument
 */
function argText(arg) {
    return arg.value ?? arg.description;
}

/**
 * Notes an event from the page: console output, exceptions, network.
 *
 * @param session - the session
 * @param message - protocol message
 */
function recordEvent(session, message) {
    const {method, params} = message;
    if (method === 'Runtime.consoleAPICalled') {
        const text = params.args.map(argText).join(' ');
        session.lines.push(`console.${params.type}: ${text}`);
    } else if (method === 'Runtime.exceptionThrown') {
        const {exception, text} = params.exceptionDetails;
        session.lines.push(`exception: ${exception?.description ?? text}`);
    } else if (method?.startsWith('Network.')) {
        recordNetwork(session, method, params);
    }
}

/**
 * Handles a message from Chrome: an answer to a command, or an event.
 *
 * @param session - the session
 * @param raw - message text
 */
function receive(session, raw) {
    const message = JSON.parse(raw);
    const answer = session.waiting.get(message.id);
    if (answer === undefined) {
        recordEvent(session, message);
        return;
    }
    session.waiting.delete(message.id);
    answer(message);
}

/**
 * Sends a protocol command and waits for the answer.
 *
 * @param session - the session
 * @param method - command name
 * @param params - command parameters
 */
function command(session, method, params = {}) {
    session.lastId += 1;
    const id = session.lastId;
    return new Promise((resolve) => {
        session.waiting.set(id, resolve);
        session.socket.send(JSON.stringify({id, method, params}));
    });
}

/**
 * Evaluates an expression in the page.
 *
 * @param session - the session
 * @param expression - JavaScript
 * @returns the protocol answer
 */
function evaluate(session, expression) {
    return command(session, 'Runtime.evaluate', {expression, returnByValue: true, awaitPromise: true});
}

/**
 * The middle of an element on the screen.
 *
 * @param session - the session
 * @param selector - CSS selector
 * @returns x and y
 */
async function centreOf(session, selector) {
    const find = `document.querySelector(${JSON.stringify(selector)})?.getBoundingClientRect()`;
    const middle = 'b && [b.left + b.width / 2, b.top + b.height / 2]';
    const answer = await evaluate(session, `(() => { const b = ${find}; return ${middle}; })()`);
    const centre = answer.result?.result?.value;
    if (!Array.isArray(centre)) {
        throw new Error(`no element matches ${selector}`);
    }
    return centre;
}

/**
 * Waits.
 *
 * @param _session - the session, unused
 * @param step - `{wait: ms}`
 */
async function stepWait(_session, step) {
    await sleep(step.wait);
}

/**
 * Clicks with the mouse.
 *
 * @param session - the session
 * @param step - `{click: selector}`
 */
async function stepClick(session, step) {
    const [x, y] = await centreOf(session, step.click);
    await command(session, 'Input.dispatchMouseEvent', {type: 'mouseMoved', x, y});
    await command(session, 'Input.dispatchMouseEvent', {type: 'mousePressed', x, y, button: 'left', clickCount: 1});
    await command(session, 'Input.dispatchMouseEvent', {type: 'mouseReleased', x, y, button: 'left', clickCount: 1});
    console.log(`input click ${step.click}`);
}

/**
 * Taps with a finger.
 *
 * @param session - the session
 * @param step - `{tap: selector}`
 */
async function stepTap(session, step) {
    const [x, y] = await centreOf(session, step.tap);
    await command(session, 'Emulation.setTouchEmulationEnabled', {enabled: true, maxTouchPoints: 5});
    await command(session, 'Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [{x, y}]});
    await command(session, 'Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []});
    console.log(`input tap ${step.tap}`);
}

/**
 * Starts logging the requests whose URL contains a text.
 *
 * @param session - the session
 * @param step - `{net: text}`
 */
async function stepNet(session, step) {
    session.watch.part = step.net;
    await command(session, 'Network.enable');
}

/**
 * Navigates to a URL.
 *
 * @param session - the session
 * @param step - `{reload: url}`
 */
async function stepReload(session, step) {
    await command(session, 'Page.navigate', {url: step.reload});
    await sleep(SETTLE_MS);
}

/**
 * Limits the network speed.
 *
 * @param session - the session
 * @param step - `{throttle: bytesPerSecond}`
 */
async function stepThrottle(session, step) {
    await command(session, 'Network.enable');
    await command(session, 'Network.emulateNetworkConditions', {
        offline: false,
        latency: 40,
        downloadThroughput: step.throttle,
        uploadThroughput: step.throttle,
    });
}

/**
 * Sets the viewport.
 *
 * @param session - the session
 * @param step - `{viewport: [width, height, mobile]}`
 */
async function stepViewport(session, step) {
    const [width, height, mobile] = step.viewport;
    const metrics = {width, height, deviceScaleFactor: 1, mobile: Boolean(mobile)};
    await command(session, 'Emulation.setDeviceMetricsOverride', metrics);
    await sleep(500);
}

/**
 * Saves a screenshot.
 *
 * @param session - the session
 * @param step - `{shot: file, full: 1}`
 */
async function stepShot(session, step) {
    const options = {format: 'png', captureBeyondViewport: Boolean(step.full)};
    const shot = await command(session, 'Page.captureScreenshot', options);
    writeFileSync(step.shot, Buffer.from(shot.result.data, 'base64'));
    console.log(`shot ${step.shot}`);
}

/**
 * Evaluates JavaScript in the page and prints the result.
 *
 * @param session - the session
 * @param step - `{eval: js}`
 */
async function stepEval(session, step) {
    const answer = await evaluate(session, step.eval);
    const value = answer.result?.result?.value ?? answer.result?.exceptionDetails?.text;
    console.log(`> ${step.eval}\n  ${JSON.stringify(value)}`);
}

/** Step kinds by the key that names them. */
const STEPS = {
    wait: stepWait,
    click: stepClick,
    tap: stepTap,
    net: stepNet,
    reload: stepReload,
    throttle: stepThrottle,
    viewport: stepViewport,
    shot: stepShot,
    eval: stepEval,
};

/**
 * Runs one step.
 *
 * @param session - the session
 * @param step - the step object
 */
async function runStep(session, step) {
    const kind = Object.keys(STEPS).find((name) => name in step);
    if (kind === undefined) {
        throw new Error(`unknown step ${JSON.stringify(step)}`);
    }
    await STEPS[kind](session, step);
}

/**
 * Attaches to the page of a started Chrome and turns on its console and page events.
 *
 * @param port - debugging port
 */
async function openSession(port) {
    const socket = new WebSocket(await waitForPage(port));
    await new Promise((resolve) => {
        socket.onopen = resolve;
    });
    const session = {socket, lastId: 0, waiting: new Map(), lines: [], watch: {part: '', ids: new Set()}};
    socket.onmessage = (event) => receive(session, event.data);
    await command(session, 'Runtime.enable');
    await command(session, 'Page.enable');
    return session;
}

/** Opens the page, runs the steps, prints what the page logged. */
async function main() {
    const [url, stepsJson, ...flags] = process.argv.slice(2);
    if (url === undefined || stepsJson === undefined) {
        console.error('usage: node scripts/dev/cdp.mjs <url> \'<steps as a JSON array>\' [chrome flags...]');
        process.exitCode = 2;
        return;
    }
    const steps = JSON.parse(stepsJson);
    const chrome = launchChrome(flags);
    try {
        const session = await openSession(chrome.port);
        await command(session, 'Page.navigate', {url});
        await sleep(SETTLE_MS);
        for (const step of steps) {
            await runStep(session, step);
        }
        console.log(session.lines.length > 0 ? session.lines.join('\n') : '(no console errors or logs)');
        session.socket.close();
    } finally {
        stopChrome(chrome);
    }
}

await main();
