import { TestBed } from '@angular/core/testing';
import { Preferences } from './preferences';

describe('Reading preferences', () => {
  const key = 'amani.preferences';
  const previous = localStorage.getItem(key);

  beforeEach(() => localStorage.removeItem(key));
  afterEach(() => {
    if (previous === null) localStorage.removeItem(key);
    else localStorage.setItem(key, previous);
    document.documentElement.lang = 'en';
    delete document.documentElement.dataset['theme'];
  });

  it('defaults to English and follows the system on malformed input', () => {
    localStorage.setItem(key, '{');
    const pref = TestBed.inject(Preferences);
    expect(pref.text('Home', 'Utama')).toBe('Home');
    expect(pref.theme()).toBe('auto');
  });

  it('persists selections and updates the root language and palette', () => {
    const pref = TestBed.inject(Preferences);
    pref.language.set('ms');
    pref.theme.set('dark');
    TestBed.tick();
    expect(document.documentElement.lang).toBe('ms');
    expect(document.documentElement.dataset['theme']).toBe('dark');
    expect(JSON.parse(localStorage.getItem(key)!)).toEqual({ language: 'ms', theme: 'dark' });
  });

  it('restores saved Malay and light mode', () => {
    localStorage.setItem(key, JSON.stringify({ language: 'ms', theme: 'light' }));
    const pref = TestBed.inject(Preferences);
    expect(pref.text('Home', 'Utama')).toBe('Utama');
    expect(pref.theme()).toBe('light');
  });
});
