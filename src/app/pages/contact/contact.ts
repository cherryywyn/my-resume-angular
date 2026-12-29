import { Preferences } from '../../preferences';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  readonly pref = inject(Preferences);
}
