import { Routes } from '@angular/router';
import { DetalleProducto } from './productos/detalle-producto';
import { ListaProductos } from './productos/lista-productos';

export const routes: Routes = [
  { path: '', component: ListaProductos, title: 'Catálogo demo' },
  { path: 'producto/:id', component: DetalleProducto, title: 'Detalle de producto' },
  { path: '**', redirectTo: '' },
];
