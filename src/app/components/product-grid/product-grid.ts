import { Component, Input } from '@angular/core';
import type { Product } from '../../models';

@Component({
  selector: 'app-product-grid',
  standalone: false,
  templateUrl: './product-grid.html',
  styleUrl: './product-grid.css',
})
export class ProductGrid {
  @Input() id = 'shop';
  @Input() eyebrow = 'Best Sellers';
  @Input() title = '';
  @Input() accent = '';
  @Input() subtitle = '';
  @Input() products: Product[] = [];
}
