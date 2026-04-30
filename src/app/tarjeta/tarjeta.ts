import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tarjeta',
  standalone: true,
  templateUrl: './tarjeta.html',
  styleUrls: ['./tarjeta.css'],
  // Vinculamos la variable de entrada directamente a una variable CSS
  host: {
    '[style.--color-accent]': 'color'
  }
})
export class TarjetaComponent {
  @Input() nombre: string = 'Usuario';
  @Input() edad: number = 0;
  @Input() color: string = '#818cf8'; // Color por defecto (Indigo)

  likes: number = 0;

  darLike(): void {
    this.likes++;
  }
}