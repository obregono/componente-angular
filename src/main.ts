import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';

// CORRECCIÓN: Cambiamos 'App' por 'AppComponent'
import { AppComponent } from './app/app'; 

// CORRECCIÓN: Usamos 'AppComponent' para arrancar
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));