import { Preferences } from '../../preferences';
import { RouterLink } from '@angular/router';
import { Component, inject } from '@angular/core';

@Component({
  imports: [RouterLink],
  selector: 'app-hobbies',
  templateUrl: './hobbies.html',
  styleUrl: './hobbies.css',
})
export class Hobbies {
  readonly pref = inject(Preferences);
}
