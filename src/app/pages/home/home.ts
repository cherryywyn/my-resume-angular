import { Preferences } from '../../preferences';
import { RouterLink } from '@angular/router';
import { Component, inject } from '@angular/core';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly places = [
    { id: 'unpad', en: 'Jatinangor / UNPAD', ms: 'Jatinangor / UNPAD' },
    { id: 'ntu', en: 'Singapore / NTU', ms: 'Singapura / NTU' },
    { id: 'vin', en: 'Hanoi / VinUniversity', ms: 'Hanoi / VinUniversity' },
    { id: 'ugj', en: 'Cirebon / UGJ', ms: 'Cirebon / UGJ' },
  ] as const;

  readonly pref = inject(Preferences);
}
