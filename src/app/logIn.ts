
import {Component, signal} from '@angular/core';
import {form, FormField} from '@angular/forms/signals';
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

/* function writeUserData (userID:Md5, imageURL:Blob):void{
return void;

} */
export class logIn{
loginModel = signal<LoginData>({
email:'',
password:'',
});

loginForm= form(this.loginModel);
// Import the functions you need from the SDKs you need

onSubmit(event:Event){
event.preventDefault();
const credentials = this.loginModel();
console.log('Logging in with:',credentials);
const hashedKey = new Md5();
hashedKey.appendStr(credentials.email);
hashedKey.appendStr(credentials.password);
hashedKey.end();
console.log('Stored key:', hashedKey);
}
};

