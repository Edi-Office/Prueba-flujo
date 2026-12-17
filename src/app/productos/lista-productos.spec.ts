import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ListaProductos } from './lista-productos';

describe('ListaProductos', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaProductos],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('filtra la lista al escribir en el buscador', async () => {
    const fixture = TestBed.createComponent(ListaProductos);
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;
    const input = html.querySelector('input') as HTMLInputElement;

    input.value = 'silla';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    const tarjetas = html.querySelectorAll('.tarjeta');
    expect(tarjetas.length).toBe(1);
    expect(tarjetas[0].textContent).toContain('Silla Ergonómica Atlas');
  });

  it('muestra un mensaje cuando no hay resultados', async () => {
    const fixture = TestBed.createComponent(ListaProductos);
    const html = fixture.nativeElement as HTMLElement;
    const input = html.querySelector('input') as HTMLInputElement;

    input.value = 'xyz';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(html.querySelector('.vacio')?.textContent).toContain('Sin resultados');
  });
});
