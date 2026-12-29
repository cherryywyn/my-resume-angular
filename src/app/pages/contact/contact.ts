import { Preferences } from '../../preferences';
import { Component, inject } from '@angular/core';

interface ContactLink {
  href: string;
  label: string;
  detail: string;
  malayLabel?: string;
  malayDetail?: string;
}

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  readonly links: readonly ContactLink[] = [
    {
      href: 'mailto:amanisyakirah99@gmail.com',
      label: 'Email', malayLabel: 'E-mel', detail: 'amanisyakirah99@gmail.com',
    },
    {
      href: 'https://www.linkedin.com/in/amanisykrh',
      label: 'LinkedIn ↗', detail: 'in/amanisykrh',
    },
    {
      href: 'https://github.com/cherryywyn',
      label: 'GitHub ↗', detail: 'cherryywyn',
    },
    {
      href: 'https://kiase-edu.streamlit.app/',
      label: 'KIASE ↗', detail: 'Bilingual learning website',
      malayDetail: 'Laman pembelajaran dwibahasa',
    },
  ];

  readonly pref = inject(Preferences);
}
