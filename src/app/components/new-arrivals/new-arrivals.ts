import { Component } from '@angular/core';
import { CATALOG } from '../../data/catalog';
import type { Product } from '../../models';

@Component({
  selector: 'app-new-arrivals',
  standalone: false,
  templateUrl: './new-arrivals.html',
  styleUrl: './new-arrivals.css',
})
export class NewArrivals {
  readonly products: Product[] = CATALOG.filter(
    (product) => product.badge === 'NEW'
  );
}
