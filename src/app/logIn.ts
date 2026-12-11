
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
/*async login method here for firebase */
}

}  
