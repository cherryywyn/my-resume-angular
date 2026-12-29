# Amani Syakirah | Linguistics and Information Technology

This standalone Angular SPA brings the [static resume](https://cherryywyn.github.io/amani-resume-site/) into three views. The shared App shell keeps the header, current-page indicator and footer in place while RouterOutlet changes the page.

| Path | Component under src/app/pages | Content |
| --- | --- | --- |
| `/` | Home in home/home.ts | Resume, projects and the Mobility map and timeline |
| `/hobbies` | Hobbies in hobbies/hobbies.ts | Photographic journal |
| `/contact` | Contact in contact/contact.ts | Availability, links and resume download |
| `**` | Redirect to `/` | Unknown URLs return home |

Angular CLI 20 uses short filenames with matching .html and .css files. Routes live in `src/app/app.routes.ts`. Global typography, colors, breakpoints, motion and print rules live in `src/styles.css`. Component styles handle each layout. The injected Preferences service uses signals for English or Bahasa Melayu and Auto, Light or Dark. It saves choices in localStorage when available. Auto follows the system color scheme. Photos and the public PDF are served from `public/assets`.

### Local use

Tested environment — Windows, Node.js 22.20.0, npm 10.9.3, Angular CLI 20.3.43, Angular 20.3.36, TypeScript 5.9.3 and Git 2.56.1.windows.1. See [Angular version compatibility](https://angular.dev/reference/versions).

Run in the project root. Open [localhost](http://localhost:4200/) after starting the server. Run tests and builds in a second terminal with Chrome available.

```powershell
npm.cmd ci
npm.cmd start
npm.cmd test -- --watch=false --browsers=ChromeHeadless
npm.cmd run build
npm.cmd run build:pages
```

### GitHub Pages preparation

The last command builds production files with `--base-href /my-resume-angular/` and copies index.html to 404.html for direct visits to client routes. GitHub Pages can return HTTP 404 on those initial requests while Angular still renders the requested page. Generated output stays out of main.

**Pending approval.** Only from the separate public project after its GitHub repository and main branch exist, rebuild with `npm.cmd run build:pages` and use the local angular-cli-ghpages 3.1.2 command below. This command publishes files.

```powershell
npx.cmd angular-cli-ghpages --dir=dist/my-resume-angular/browser --branch=gh-pages --repo=https://github.com/cherryywyn/my-resume-angular.git
```

Select gh-pages and / (root) in Settings → Pages → Deploy from a branch. Verify the landing page, both direct routes and the PDF on the live site.
