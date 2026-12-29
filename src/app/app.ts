import { FormsModule } from '@angular/forms';
import { Preferences } from './preferences';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [FormsModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly pref = inject(Preferences);
  readonly pages = [
    { path: '/', en: 'Home', ms: 'Utama' },
    { path: '/hobbies', en: 'Hobbies', ms: 'Hobi' },
    { path: '/contact', en: 'Contact', ms: 'Hubungi' },
  ] as const;
  readonly email = 'amanisyakirah99@gmail.com';
}
