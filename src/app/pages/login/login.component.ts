import { Component } from '@angular/core';
import { NavBarComponent } from '../../components/navbar/navbar.component';
import { LoginFormComponent } from '../../components/login/login-form/login-form.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [NavBarComponent, LoginFormComponent],
  templateUrl: './login.component.html'
})
export class LoginComponent {}
