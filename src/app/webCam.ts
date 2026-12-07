import {Component} from '@angular/core';
import {WebcamModule} from 'ngx-webcam';

@Component({
imports:[WebcamModule],
selector: 'web-cam',
styles: ``,
template: `<body>  <div style="padding-left:18svw"> <h2 style="color: red; fontSize:'8svh'; border-radius:3vw; border: 3em grey;"> User Info </h2> 
</div>
<hr/> 
<webcam> </webcam> <br/>
<div style="padding-left: 16svw;">
<button style="borderRadius:'5svh'; font-size: 2svh; padding:25px 40px; text-align:center; display:inline-block; cursor:pointer;border-radius:5px;"onClick="imageCapture()"><h3>Capture</h3> </button> 
</div>
</body>`,
})

export class webCam{}
