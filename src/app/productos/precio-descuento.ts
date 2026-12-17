import { CurrencyPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';

/**
 * ⚠️ PR DE DEMOSTRACIÓN CON ERRORES INTENCIONALES — NO HACER MERGE.
 * Este componente lee un «cupón» de la URL y lo evalúa con eval(),
 * lo que permite inyectar código. Sirve para mostrar cómo CodeQL lo detecta.
 */
@Component({
  selector: 'app-precio-descuento',
  imports: [CurrencyPipe],
  template: `
    @if (porcentaje() > 0) {
      <s>{{ precio() | currency: 'MXN' : 'symbol-narrow' }}</s>
    }
    <strong>{{ precioFinal() | currency: 'MXN' : 'symbol-narrow' }}</strong>
  `,
})
export class PrecioDescuento {
  readonly precio = input.required<number>();

  protected readonly porcentaje = computed(() => {
    const cupon = new URLSearchParams(window.location.search).get('cupon');
    return cupon ? Number(eval(cupon)) : 0;
  });

  protected readonly precioFinal = computed(() => this.precio() * (1 - this.porcentaje() / 100));
}
