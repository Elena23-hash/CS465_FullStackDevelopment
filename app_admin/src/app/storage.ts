import { InjectionToken } from '@angular/core';

// Token used to inject the browser's local storage into other classes
export const BROWSER_STORAGE = new InjectionToken<Storage>('Browser Storage', {
  providedIn: 'root',
  factory: () => localStorage,
});
