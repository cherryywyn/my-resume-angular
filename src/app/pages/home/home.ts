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
  readonly pref = inject(Preferences);
}
