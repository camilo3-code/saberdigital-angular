import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { CatalogoComponent } from './catalogo/catalogo';
import { GestionComponent } from './gestion/gestion';
import { ContactoComponent } from './contacto/contacto';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'catalogo', component: CatalogoComponent },
  { path: 'gestion', component: GestionComponent },
  { path: 'contacto', component: ContactoComponent },
  { path: '**', redirectTo: '' }
];
