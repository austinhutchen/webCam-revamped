
import {Component, signal} from '@angular/core';
import {form, FormField} from '@angular/forms/signals';
import {initializeApp, cert} from 'firebase-admin';
import {Md5} from 'ts-md5';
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
/*const serviceAccount= require("./webcam-revamped-firebase-adminsdk-fbsvc-51fb63e2c9.json");
initializeApp({
 credential: cert(serviceAccount),
databaseURL: "https://webcam-revamped-default-rtdb.firebaseio/com"  
});
*/
const hashedKey = new Md5();
hashedKey.appendStr(credentials.email);
hashedKey.appendStr(credentials.password);
hashedKey.end();
console.log('Stored key:', hashedKey);
/*async login method here for firebase */

}

}  
