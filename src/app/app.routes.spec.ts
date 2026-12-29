import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { Home } from './pages/home/home';
import { Hobbies } from './pages/hobbies/hobbies';
import { Contact } from './pages/contact/contact';
import { Preferences } from './preferences';

describe('Resume routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    TestBed.inject(Preferences).language.set('en');
  });

  it('redirects unknown paths to the complete home portfolio', async () => {
    const harness = await RouterTestingHarness.create('/unknown/path');
    expect(TestBed.inject(Router).url).toBe('/');
    expect(harness.routeNativeElement!.querySelectorAll('details').length).toBe(4);
    expect(harness.routeNativeElement!.querySelector('h1')!.textContent).toContain('Amani');
  });

  it('preserves Malay across all three pages and translates the photo description', async () => {
    const harness = await RouterTestingHarness.create();
    const home = await harness.navigateByUrl('/', Home);
    home.pref.language.set('ms');
    harness.detectChanges();
    expect(harness.routeNativeElement!.querySelector('img')!.alt).toContain('tudung');
    await harness.navigateByUrl('/hobbies', Hobbies);
    expect(harness.routeNativeElement!.textContent).toContain('Cirebon');
    await harness.navigateByUrl('/contact', Contact);
    expect(harness.routeNativeElement!.textContent).toContain('E-mel');
    expect(harness.routeNativeElement!.querySelector('a[download]')?.getAttribute('href'))
      .toBe('assets/documents/Amani-Resume.pdf');
  });
});
