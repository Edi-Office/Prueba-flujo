import { TestBed } from '@angular/core/testing';
import { CatalogoService } from './catalogo.service';

describe('CatalogoService', () => {
  let servicio: CatalogoService;

  beforeEach(() => {
    servicio = TestBed.inject(CatalogoService);
  });

  it('devuelve todo el catálogo cuando la búsqueda está vacía', () => {
    expect(servicio.buscar('   ').length).toBe(servicio.todos().length);
  });

  it('busca sin distinguir mayúsculas ni acentos', () => {
    const resultado = servicio.buscar('NEBULA');
    expect(resultado.map((p) => p.nombre)).toEqual(['Cuaderno Nébula A5']);
  });

  it('busca también por categoría', () => {
    expect(servicio.buscar('tecnologia').every((p) => p.categoria === 'Tecnología')).toBe(true);
  });

  it('regresa undefined si el producto no existe', () => {
    expect(servicio.porId(999)).toBeUndefined();
  });
});
