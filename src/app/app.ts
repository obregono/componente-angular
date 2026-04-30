import { Component } from '@angular/core';
// Borramos la línea de import de RouterOutlet
import { TarjetaComponent } from './tarjeta/tarjeta';

@Component({
  selector: 'app-root',
  standalone: true,
  // Borramos RouterOutlet de este arreglo
  imports: [TarjetaComponent], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'mi-app';
}