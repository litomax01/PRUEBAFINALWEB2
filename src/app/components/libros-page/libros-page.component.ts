import { Component } from '@angular/core';
import { NavBarComponent } from '../navbar/navbar.component';
import { CommonModule, UpperCasePipe, CurrencyPipe, DatePipe, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LibrosService, Libro } from '../../services/libros.service';
import { DescuentoPipe } from '../../pipes/descuento.pipe';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-libros-page',
  standalone: true,
  imports: [CommonModule, FormsModule, NgFor, UpperCasePipe, CurrencyPipe, DatePipe, DescuentoPipe, NavBarComponent],
  templateUrl: './libros-page.component.html'
})
export class LibrosPageComponent {
  libros$!: Observable<Libro[]>;
  descuento = 10;
  constructor(private libros: LibrosService) {}
  ngOnInit(){ this.libros$ = this.libros.getAll(); }
}
