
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


// Initialize Firebase


onSubmit(event:Event){
/*// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB9jJ2w5r4tqm4U1N--f9oTAOjfuvN8Bgw",
  authDomain: "webcam-revamped.firebaseapp.com",
  databaseURL: "https://webcam-revamped-default-rtdb.firebaseio.com",
  projectId: "webcam-revamped",
  storageBucket: "webcam-revamped.firebasestorage.app",
  messagingSenderId: "291581933579",
  appId: "1:291581933579:web:b15cdd85018de05cdd6f0e",
  measurementId: "G-W51EPT8QBD"
};
const app = initializeApp(firebaseConfig);
*/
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

