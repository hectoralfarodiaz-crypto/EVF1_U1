import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component'; 
import { ContactoComponent } from './contacto/contacto.component';
export const routes: Routes = [
  // 1. Configura la ruta raíz (/) para que abra el componente Home
  {
    path: '', // Si la URL está vacía (ruta raíz), redirige al componente Home
    component: HomeComponent
  },

  // 2. Ruta para el componente Home
  {
    path: 'home', // La URL será /home
    component: HomeComponent
  },

  // 3. Ruta para el componente Contacto
  {
    path: 'contacto', // La URL será /contacto
    component: ContactoComponent
  }
];