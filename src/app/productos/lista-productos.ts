import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogoService } from './catalogo.service';

@Component({
  selector: 'app-lista-productos',
  imports: [CurrencyPipe, RouterLink],
  template: `
    <label class="buscador">
      Buscar
      <input
        type="search"
        placeholder="Nombre o categoría"
        [value]="busqueda()"
        (input)="busqueda.set($any($event.target).value)"
      />
    </label>

    <p class="conteo">{{ productos().length }} producto(s)</p>

    <ul class="rejilla">
      @for (producto of productos(); track producto.id) {
        <li class="tarjeta">
          <span class="categoria">{{ producto.categoria }}</span>
          <a [routerLink]="['/producto', producto.id]">{{ producto.nombre }}</a>
          <strong>{{ producto.precio | currency: 'MXN' : 'symbol-narrow' }}</strong>
          @if (producto.existencias === 0) {
            <span class="agotado">Agotado</span>
          }
        </li>
      } @empty {
        <li class="vacio">Sin resultados para «{{ busqueda() }}».</li>
      }
    </ul>
  `,
})
export class ListaProductos {
  private readonly catalogo = inject(CatalogoService);
  protected readonly busqueda = signal('');
  protected readonly productos = computed(() => this.catalogo.buscar(this.busqueda()));
}
