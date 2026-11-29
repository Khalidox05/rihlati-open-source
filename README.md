# Rihlati — رحلتي

An independent, Arabic-first, local-first progressive web app for everyday routines. This early prototype is a learning project, not a copy of any private production deployment. No account, backend, analytics, API credentials, or real user records are included.

## Features
- Create and remove daily tasks.
- Mark tasks complete independently each day.
- Local browser storage, light/dark appearance, Arabic RTL interface.
- Offline app shell after first successful load on HTTPS or localhost.

## Run locally
Requires Node.js 20+ for tests and Python 3 for the local server.

```sh
npm test
npm start
```

Open http://localhost:8000. No npm dependencies to install. For static hosting, publish this directory as the site root. To install on iPhone, open an HTTPS deployment in Safari and use Share > Add to Home Screen.

## Project status
Early learning prototype. Model tests are provided; browser/offline and mobile compatibility should be manually verified before release. No claimed users, downloads, or external contributors. Data is device-local and may be cleared by the browser. Do not store sensitive information in task names.

## Contributing
Read [CONTRIBUTING.md](CONTRIBUTING.md). See [ROADMAP.md](ROADMAP.md). Suggested MIT license is included; review ownership and licensing before publishing.

## العربية
نسخة تعليمية مستقلة لتنظيم المهام اليومية، دون حسابات أو قاعدة بيانات خارجية. شغّل الاختبارات ثم الخادم المحلي بالأوامر أعلاه. لا تحتوي على بيانات التطبيق الشخصي.
