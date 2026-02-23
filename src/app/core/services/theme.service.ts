import { DOCUMENT } from '@angular/common';
import { Inject, Injectable, signal } from '@angular/core';

export type Palette = 'blue' | 'emerald' | 'purple' | 'amber';
export type Direction = 'ltr' | 'rtl';

const STORAGE = {
  dark: 'pf.dark',
  palette: 'pf.palette',
  dir: 'pf.dir',
  wireframe: 'pf.wireframe'
};

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly isDark = signal(false);
  readonly palette = signal<Palette>('blue');
  readonly dir = signal<Direction>('ltr');
  readonly wireframe = signal(false);

  constructor(@Inject(DOCUMENT) private document: Document) {}

  init(): void {
    const storedDark = this.readBool(STORAGE.dark);
    const storedPalette = this.readString(STORAGE.palette) as Palette | null;
    const storedDir = this.readString(STORAGE.dir) as Direction | null;
    const storedWireframe = this.readBool(STORAGE.wireframe);

    const params = new URLSearchParams(this.document.defaultView?.location.search ?? '');
    const wireframeParam = params.get('wireframe') === '1';

    this.setDark(storedDark ?? false, false);
    this.setPalette(storedPalette ?? 'blue', false);
    this.setDir(storedDir ?? 'ltr', false);
    this.setWireframe(wireframeParam || storedWireframe || false, false);
    this.apply();
  }

  setDark(value: boolean, persist = true): void {
    this.isDark.set(value);
    if (persist) {
      localStorage.setItem(STORAGE.dark, String(value));
    }
    this.apply();
  }

  setPalette(value: Palette, persist = true): void {
    this.palette.set(value);
    if (persist) {
      localStorage.setItem(STORAGE.palette, value);
    }
    this.apply();
  }

  setDir(value: Direction, persist = true): void {
    this.dir.set(value);
    if (persist) {
      localStorage.setItem(STORAGE.dir, value);
    }
    this.apply();
  }

  setWireframe(value: boolean, persist = true): void {
    this.wireframe.set(value);
    if (persist) {
      localStorage.setItem(STORAGE.wireframe, String(value));
    }
    this.apply();
  }

  private apply(): void {
    const html = this.document.documentElement;
    html.classList.toggle('dark', this.isDark());
    html.setAttribute('dir', this.dir());
    html.dataset['palette'] = this.palette();
    html.dataset['wireframe'] = this.wireframe() ? '1' : '0';
  }

  private readBool(key: string): boolean | null {
    const value = localStorage.getItem(key);
    if (value === null) return null;
    return value === 'true';
  }

  private readString(key: string): string | null {
    return localStorage.getItem(key);
  }
}
