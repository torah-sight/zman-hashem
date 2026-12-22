>>>>> lang=en
## CI and deploy

`.github/workflows/ci.yml` runs on pushes to `main` and on pull requests:
typecheck, lint, `docs:check`, tests with coverage, build and `verify`.

`.github/workflows/deploy-pages.yml` publishes every language to GitHub Pages.
It never runs in the template repository itself; in a repository created from it, it is off until enabled:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.
3. Run the deployment workflow manually after checking site visibility. A private repository does not imply a private site.

All site URLs are relative: the same `dist/site` works on a domain root, under `/<repo>/`
and when opened straight from disk (`dist/site/index.html`).

>>>>> lang=ru
## CI и деплой

`.github/workflows/ci.yml` запускается при пуше в `main` и в pull request:
typecheck, lint, `docs:check`, тесты с покрытием, build и `verify`.

`.github/workflows/deploy-pages.yml` публикует все языки на GitHub Pages.
В самом шаблоне он не запускается никогда; в репозитории, созданном из шаблона, выключен, пока его не включить:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.
3. Проверьте видимость сайта и запустите деплой вручную. Приватность репозитория не гарантирует приватности сайта.

Все адреса на сайте относительные: один и тот же `dist/site` работает в корне домена, под `/<repo>/`
и при открытии прямо с диска (`dist/site/index.html`).

>>>>> lang=he
## CI ופריסה

`.github/workflows/ci.yml` רץ בדחיפה ל־`main` ובכל pull request:
typecheck, lint, `docs:check`, בדיקות עם כיסוי, build ו-`verify`.

`.github/workflows/deploy-pages.yml` מפרסם את כל השפות ל-GitHub Pages.
במאגר התבנית עצמו הוא לעולם לא רץ; במאגר שנוצר ממנה הוא כבוי עד שמפעילים אותו:

1. Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `DEPLOY_PAGES` = `true`.
3. יש לבדוק את הגדרות החשיפה ולהפעיל את הפריסה ידנית. מאגר פרטי אינו מבטיח אתר פרטי.

כל הכתובות באתר יחסיות: אותו `dist/site` עובד בשורש דומיין, תחת `/<repo>/`
וגם כשפותחים אותו ישירות מהדיסק (`dist/site/index.html`).

