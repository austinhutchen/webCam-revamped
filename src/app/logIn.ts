
import {Component, signal} from '@angular/core';
import {form, FormField} from '@angular/forms/signals';
import {initializeApp} from 'firebase-admin';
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
// Import the functions you need from the SDKs you need

onSubmit(event:Event){
var admin = require('firebase-admin');
var serviceAccount = require('webcam-revamped-firebase-adminsdk-fbsvc-442724b919.json');
admin.initializeApp({
credential: admin.credential.cert(serviceAccount),
databseURL:"https://webcam-revamped-default-rtdb.firebasio.com"

});
event.preventDefault();
const credentials = this.loginModel();
console.log('Logging in with:',credentials);
const hashedKey = new Md5();
hashedKey.appendStr(credentials.email);
hashedKey.appendStr(credentials.password);
hashedKey.end();
console.log('Stored key:', hashedKey);
/*async login method here for firebase */
}
};

