import { Component, computed, inject } from '@angular/core';
import { CommonModule, UpperCasePipe, CurrencyPipe, DatePipe } from '@angular/common';
import { NavBarComponent } from '../navbar/navbar.component';
import { DescuentoPipe } from '../../pipes/descuento.pipe';
import { LibrosService } from '../../services/libros.service';

@Component({
  selector: 'app-libros-page',
  standalone: true,
  imports: [CommonModule, NavBarComponent, UpperCasePipe, CurrencyPipe, DatePipe, DescuentoPipe],
  templateUrl: './libros-page.component.html',
  styleUrls: ['./libros-page.component.css']
})
export class LibrosPageComponent {
  private librosSrv = inject(LibrosService);
  libros = computed(() => this.librosSrv.libros());
}
