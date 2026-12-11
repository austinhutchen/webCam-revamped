
import {Component, signal} from '@angular/core';
import {form, FormField} from '@angular/forms/signals';

interface LoginData{
email: string;
password: string;
}

@Component({
selector: 'log-in',
templateUrl:'logIn.html',
styleUrl:'logIn.css',
imports: [FormField],
})


export class logIn{
loginModel = signal<LoginData>({
email:'',
password:'',
});

loginForm= form(this.loginModel);

onSubmit(event:Event){
event.preventDefault();
const credentials = this.loginModel();
console.log('Logging in with:',credentials);
var admin = require("firebase-admin");
var serviceAccount= require("webcam-revamped-firebase-adminsdk-fbsvc-51fb63e2c9.json");
admin.initializeApp({
 credential: admin.credential.cert(serviceAccount),
databaseUrl: "https://webcam-revamped-default-rtdb.firebaseio/com"  
});
/*async login method here for firebase */

}

}  
