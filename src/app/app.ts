import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {webCam} from './webCam';
import {logIn} from './logIn';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,webCam,logIn],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('webCam');
}
