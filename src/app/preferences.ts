import { DOCUMENT } from '@angular/common';
import { effect, inject, Injectable, signal } from '@angular/core';

export type Language = 'en' | 'ms';

@Injectable({ providedIn: 'root' })
export class Preferences {
  private readonly root = inject(DOCUMENT).documentElement;
  readonly language = signal<Language>('en');

  constructor() {
    effect(() => {
      this.root.lang = this.language();
    });
  }

  text(en: string, ms: string): string {
    return this.language() === 'ms' ? ms : en;
  }
}
