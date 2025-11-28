import { Component, signal } from '@angular/core';
import { Home } from './pages/home/home';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Home],
  template: `<app-home></app-home>`,
})
export class App {
  protected readonly title = signal('static-content-app');
}
