/** Modelo de un producto del catálogo de demostración (datos 100% ficticios). */
export interface Producto {
  id: number;
  nombre: string;
  categoria: 'Papelería' | 'Oficina' | 'Tecnología' | 'Mobiliario';
  precio: number;
  existencias: number;
  descripcion: string;
}
