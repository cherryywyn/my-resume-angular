import { DOCUMENT } from '@angular/common';
import { effect, inject, Injectable, signal } from '@angular/core';

export type Theme = 'auto' | 'light' | 'dark';
export type Language = 'en' | 'ms';

@Injectable({ providedIn: 'root' })
export class Preferences {
  private readonly root = inject(DOCUMENT).documentElement;
  private readonly saved = this.restore();
  readonly language = signal<Language>(this.saved?.language === 'ms' ? 'ms' : 'en');

  readonly theme = signal<Theme>(
    this.saved?.theme === 'light' || this.saved?.theme === 'dark' ? this.saved.theme : 'auto'
  );

  constructor() {
    effect(() => {
      this.root.lang = this.language();
      this.root.dataset['theme'] = this.theme();
      try {
        localStorage.setItem('amani.preferences', JSON.stringify({
          language: this.language(), theme: this.theme(),
        }));
      } catch {
        // Private browsing may restrict storage. Signals still work for this visit.
      }
    });
  }

  private restore(): { language?: Language; theme?: Theme } | null {
    try {
      return JSON.parse(localStorage.getItem('amani.preferences') ?? 'null');
    } catch {
      return null;
    }
  }

  text(en: string, ms: string): string {
    return this.language() === 'ms' ? ms : en;
  }
}
