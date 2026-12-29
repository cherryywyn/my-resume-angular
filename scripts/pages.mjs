import { copyFileSync, writeFileSync } from 'node:fs';

const site = 'dist/my-resume-angular/browser';
// GitHub Pages serves this document at the requested URL on direct route visits.
copyFileSync(site + '/index.html', site + '/404.html');
writeFileSync(site + '/.nojekyll', '');
