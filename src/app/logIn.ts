/*
import {Component, signal} from '@angular/core';
import {form, formField} from '@angular/forms/signals';

interface LoginData{
email: string;
password: string;
}

@Component({
selector: 'app-root',
templateUrl:'logIn.html',
styleUrl:'logIn.css',
imports: [formField],
})


export class App{
loginModel = signal<LoginData>({
email:'',
password:'',
});

loginForm= form(this.loginModel);

onSubmit(event:Event){
event.preventDefault();
const credentials = this.loginModel();
console.log('Logging in with:',credentials);

}

}  */
