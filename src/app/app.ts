import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DrawflowWrapper } from './drawflow-wrapper/drawflow-wrapper';

@Component({
  selector: 'app-root',
  imports: [ DrawflowWrapper],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('drawjs-demo');
}
