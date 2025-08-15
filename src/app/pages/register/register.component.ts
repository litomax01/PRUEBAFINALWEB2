
import { Component } from '@angular/core';
import { NavBarComponent } from '../../components/navbar/navbar.component';
import { RegisterFormComponent } from '../../components/auth/register-form/register-form.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [NavBarComponent, RegisterFormComponent],
  templateUrl: './register.component.html'
})
export class RegisterComponent {}
