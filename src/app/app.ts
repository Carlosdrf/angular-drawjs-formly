import { Component, signal } from '@angular/core';
import { DrawflowWrapper } from './drawflow-wrapper/drawflow-wrapper';

@Component({
  selector: 'app-root',
  imports: [DrawflowWrapper],
  templateUrl: './app.html',
  standalone: true,
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('drawjs-demo');
}
