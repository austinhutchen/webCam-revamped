import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {WebcamModule} from 'ngx-webcam';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,WebcamModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('webCam');
}
