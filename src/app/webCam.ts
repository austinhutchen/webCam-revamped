import {Component} from '@angular/core';
import {WebcamModule} from 'ngx-webcam';

@Component({
imports:[WebcamModule],
selector: 'web-cam',
styles: '',
template: '<body> <h3> user info </h3> <hr/>  <webcam> </webcam> </body>',
})

export class webCam{}
