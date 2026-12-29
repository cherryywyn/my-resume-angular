import { Mobility } from './mobility';
import { Preferences } from '../../preferences';
import { RouterLink } from '@angular/router';
import { Component, inject } from '@angular/core';

@Component({
  imports: [RouterLink, Mobility],
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly pref = inject(Preferences);
}
