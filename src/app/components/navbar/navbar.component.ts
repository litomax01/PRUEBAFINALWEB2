import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule, AsyncPipe } from '@angular/common';
import { AutenticacionService } from '../../services/auth.service';


@Component({
  selector: 'app-navbar',                       // <— ESTE selector se usa en los .html
  standalone: true,
  imports: [CommonModule, RouterLink, AsyncPipe],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavBarComponent {
  constructor(public auth: AutenticacionService, private router: Router) {}

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
