import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'descuento', standalone: true })
export class DescuentoPipe implements PipeTransform {
  transform(precio: number, porcentaje: number = 0): number {
    if (!precio || !porcentaje) return precio || 0;
    return +(precio * (1 - porcentaje / 100)).toFixed(2);
  }
}
