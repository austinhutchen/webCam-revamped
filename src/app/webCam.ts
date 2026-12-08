import {Component} from '@angular/core';
import {WebcamModule} from 'ngx-webcam';

@Component({
imports:[WebcamModule],
selector: 'web-cam',
styleUrl: 'web-cam.css',
template: `<body>  <header> <h2> User Info </h2> 
</header>
<hr/> 
<div style="border-radius: 3svw; border: 3em gray;">
<webcam id="cam-component"> </webcam> <br/>
</div>
<div style="padding-left: 14svw;">
<button onClick="imageCapture()"><h3>Capture</h3> </button> 
</div>
</body>`,
})

export class webCam{
}
