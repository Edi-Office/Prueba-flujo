import { Injectable } from '@angular/core';
import { Producto } from './producto';

/** Datos ficticios: nombres, precios y existencias inventados para la demo. */
const PRODUCTOS: Producto[] = [
  {
    id: 1,
    nombre: 'Cuaderno Nébula A5',
    categoria: 'Papelería',
    precio: 59,
    existencias: 120,
    descripcion: 'Cuaderno de 100 hojas con pasta flexible.',
  },
  {
    id: 2,
    nombre: 'Bolígrafo Cometa Azul',
    categoria: 'Papelería',
    precio: 12,
    existencias: 540,
    descripcion: 'Tinta de secado rápido, punto mediano.',
  },
  {
    id: 3,
    nombre: 'Engrapadora Orión',
    categoria: 'Oficina',
    precio: 149,
    existencias: 35,
    descripcion: 'Engrapa hasta 25 hojas.',
  },
  {
    id: 4,
    nombre: 'Organizador Vega',
    categoria: 'Oficina',
    precio: 229,
    existencias: 18,
    descripcion: 'Organizador de escritorio con cinco compartimentos.',
  },
  {
    id: 5,
    nombre: 'Mouse Inalámbrico Lumen',
    categoria: 'Tecnología',
    precio: 349,
    existencias: 42,
    descripcion: 'Mouse silencioso con receptor USB.',
  },
  {
    id: 6,
    nombre: 'Teclado Pulsar',
    categoria: 'Tecnología',
    precio: 599,
    existencias: 0,
    descripcion: 'Teclado compacto en español.',
  },
  {
    id: 7,
    nombre: 'Silla Ergonómica Atlas',
    categoria: 'Mobiliario',
    precio: 2899,
    existencias: 7,
    descripcion: 'Respaldo de malla y soporte lumbar ajustable.',
  },
  {
    id: 8,
    nombre: 'Lámpara de Escritorio Aurora',
    categoria: 'Mobiliario',
    precio: 459,
    existencias: 23,
    descripcion: 'Luz LED con tres niveles de intensidad.',
  },
];

@Injectable({ providedIn: 'root' })
export class CatalogoService {
  todos(): Producto[] {
    return PRODUCTOS;
  }

  porId(id: number): Producto | undefined {
    return PRODUCTOS.find((p) => p.id === id);
  }

  /** Filtra por texto en nombre o categoría, sin distinguir mayúsculas ni acentos. */
  buscar(texto: string): Producto[] {
    const consulta = normalizar(texto.trim());
    if (!consulta) {
      return PRODUCTOS;
    }
    return PRODUCTOS.filter(
      (p) => normalizar(p.nombre).includes(consulta) || normalizar(p.categoria).includes(consulta),
    );
  }
}

function normalizar(valor: string): string {
  return valor.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}
