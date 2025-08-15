import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'descuento', standalone: true })
export class DescuentoPipe implements PipeTransform {
  transform(precio: number, porcentaje: number = 0): number {
    if (!precio || porcentaje <= 0) return precio;
    const factor = (100 - porcentaje) / 100;
    return +(precio * factor).toFixed(2);
  }
}
