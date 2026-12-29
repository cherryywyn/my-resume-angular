import { FormsModule } from '@angular/forms';
import { Preferences } from './preferences';
import { DOCUMENT } from '@angular/common';
import { Component, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [FormsModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly pref = inject(Preferences);
  private readonly document = inject(DOCUMENT);
  private readonly navigation = toSignal(
    inject(Router).events.pipe(filter(event => event instanceof NavigationEnd))
  );

  constructor() {
    effect(() => {
      const url = this.navigation()?.urlAfterRedirects;
      if (!url) return;
      const path = url.split(/[?#]/)[0];
      const title = path === '/contact' ? this.pref.text('Contact', 'Hubungi')
        : path === '/hobbies' ? this.pref.text('Beyond the Resume', 'Di Sebalik Resume')
        : this.pref.text('Linguistics & IT Portfolio', 'Portfolio Linguistik dan Teknologi Maklumat');
      this.document.title = title + ' | Amani Syakirah';
    });
    // Leave the skip link first in the tab order on initial load.
    let firstVisit = true;
    effect(() => {
      const url = this.navigation()?.urlAfterRedirects;
      if (!url) return;
      if (firstVisit) {
        firstVisit = false;
        return;
      }
      if (!url.includes('#')) {
        this.document.getElementById('main')?.focus({ preventScroll: true });
      }
    });
  }

  readonly pages = [
    { path: '/', en: 'Home', ms: 'Utama' },
    { path: '/hobbies', en: 'Hobbies', ms: 'Hobi' },
    { path: '/contact', en: 'Contact', ms: 'Hubungi' },
  ] as const;
  readonly email = 'amanisyakirah99@gmail.com';
}
