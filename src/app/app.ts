import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {webCam} from './webCam';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,webCam],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('webCam');
}
