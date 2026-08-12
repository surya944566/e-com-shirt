import { Component } from '@angular/core';
import { CATALOG } from '../../data/catalog';
import type { Product } from '../../models';

@Component({
  selector: 'app-collections-page',
  standalone: false,
  templateUrl: './collections-page.html',
  styleUrl: './collections-page.css',
})
export class CollectionsPage {
  readonly collections: Product[] = CATALOG.filter(
    (product) => !product.badge || product.badge !== 'NEW'
  ).slice(0, 4);
}
