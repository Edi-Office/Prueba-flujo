import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogoService } from './catalogo.service';

@Component({
  selector: 'app-detalle-producto',
  imports: [CurrencyPipe, RouterLink],
  template: `
    <a routerLink="/">← Volver al catálogo</a>
    @if (producto(); as p) {
      <article class="detalle">
        <span class="categoria">{{ p.categoria }}</span>
        <h2>{{ p.nombre }}</h2>
        <p>{{ p.descripcion }}</p>
        <p>
          <strong>{{ p.precio | currency: 'MXN' : 'symbol-narrow' }}</strong>
          · {{ p.existencias > 0 ? p.existencias + ' en existencia' : 'Agotado' }}
        </p>
      </article>
    } @else {
      <p>Producto no encontrado.</p>
    }
  `,
})
export class DetalleProducto {
  private readonly catalogo = inject(CatalogoService);
  /** Llega desde la ruta /producto/:id gracias a withComponentInputBinding(). */
  readonly id = input.required<string>();
  protected readonly producto = computed(() => this.catalogo.porId(Number(this.id())));
}
