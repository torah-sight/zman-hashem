// Static server for dist/site, for checking a build in a real browser: byte ranges, a request log,
// optional throttling and blocked URLs.
//   node scripts/dev/serve.mjs [port]
//   SLOW=<kB/s>        send every file at that speed
//   BLOCK=/sw.js,/x    answer these URL endings with 404 (e.g. to try the site without its service worker)
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {createServer} from 'node:http';
import path from 'node:path';
import {setTimeout as sleep} from 'node:timers/promises';
import {fileURLToPath} from 'node:url';

/** The built site. */
const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'dist', 'site');

/** Port to listen on. */
const PORT = Number(process.argv[2] ?? 4181);

/** Throttle in kB/s; 0 sends at full speed. */
const SLOW_KBPS = Number(process.env['SLOW'] ?? 0);

/** URL endings answered with 404. */
const BLOCKED = (process.env['BLOCK'] ?? '').split(',').filter(Boolean);

/** Size of one write while throttling, bytes. */
const CHUNK = 8192;

/** Matches a `Range` header with one range. */
const RANGE_RE = /^bytes=(\d*)-(\d*)$/u;

/** Content types by extension. */
const TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.svg': 'image/svg+xml',
    '.webp': 'image/webp',
    '.png': 'image/png',
    '.ico': 'image/x-icon',
    '.woff2': 'font/woff2',
    '.mp3': 'audio/mpeg',
    '.mp4': 'video/mp4',
    '.txt': 'text/plain; charset=utf-8',
};

/**
 * The file a URL path points at, with the size; null when there is none or it lies outside the site.
 *
 * @param urlPath - path of the request URL
 */
async function findFile(urlPath) {
    try {
        const file = path.join(SITE, decodeURIComponent(urlPath));
        if (file !== SITE && !file.startsWith(SITE + path.sep)) {
            return null;
        }
        const info = await stat(file);
        return info.isDirectory() ? findFile(path.posix.join(urlPath, 'index.html')) : {file, size: info.size};
    } catch {
        return null;
    }
}

/**
 * The byte range a request asks for: the whole file without a valid `Range`, null when it is unsatisfiable.
 *
 * @param header - `Range` request header, if any
 * @param size - file size, bytes
 */
function byteRange(header, size) {
    const match = RANGE_RE.exec(header ?? '');
    if (match === null || (match[1] === '' && match[2] === '')) {
        return {start: 0, end: size - 1, partial: false};
    }
    const start = match[1] === '' ? Math.max(0, size - Number(match[2])) : Number(match[1]);
    const end = match[1] === '' || match[2] === '' ? size - 1 : Math.min(Number(match[2]), size - 1);
    return start < size && start <= end ? {start, end, partial: true} : null;
}

/**
 * Writes a stream to the response at the throttled speed.
 *
 * @param stream - file stream
 * @param response - the response
 */
async function pipeSlowly(stream, response) {
    for await (const chunk of stream) {
        for (let at = 0; at < chunk.length && !response.destroyed; at += CHUNK) {
            response.write(chunk.subarray(at, at + CHUNK));
            await sleep((CHUNK / (SLOW_KBPS * 1024)) * 1000);
        }
    }
    response.end();
}

/**
 * Logs a request when its response is over or the connection is dropped.
 *
 * @param request - the request
 * @param response - the response
 * @param stream - file stream, or null when there is no body
 */
function logWhenDone(request, response, stream) {
    const started = Date.now();
    let sent = 0;
    stream?.on('data', (chunk) => {
        sent += chunk.length;
    });
    response.on('close', () => {
        const range = request.headers.range ?? '-';
        const ms = Date.now() - started;
        const done = response.writableFinished;
        console.log(`${response.statusCode} ${request.url} range=${range} sent=${sent} ms=${ms} done=${done}`);
    });
}

/**
 * Answers one request.
 *
 * @param request - the request
 * @param response - the response
 */
async function handle(request, response) {
    const urlPath = new URL(request.url ?? '/', 'http://localhost').pathname;
    const found = BLOCKED.some((ending) => urlPath.endsWith(ending)) ? null : await findFile(urlPath);
    const range = found === null ? null : byteRange(request.headers.range, found.size);
    if (found === null || range === null) {
        const headers = found === null ? {} : {'Content-Range': `bytes */${found.size}`};
        response.writeHead(found === null ? 404 : 416, headers);
        response.end();
        logWhenDone(request, response, null);
        return;
    }
    const type = TYPES[path.extname(found.file)] ?? 'application/octet-stream';
    const headers = {'Content-Type': type, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache'};
    headers['Content-Length'] = String(range.end - range.start + 1);
    if (range.partial) {
        headers['Content-Range'] = `bytes ${range.start}-${range.end}/${found.size}`;
    }
    response.writeHead(range.partial ? 206 : 200, headers);
    const stream = createReadStream(found.file, {start: range.start, end: range.end});
    logWhenDone(request, response, stream);
    if (SLOW_KBPS > 0) {
        await pipeSlowly(stream, response);
    } else {
        stream.pipe(response);
    }
}

createServer(handle).listen(PORT, () => {
    const blocked = BLOCKED.join(',') || '-';
    console.log(`serving ${SITE} on http://localhost:${PORT}/ (slow=${SLOW_KBPS} kB/s, blocked=${blocked})`);
});
