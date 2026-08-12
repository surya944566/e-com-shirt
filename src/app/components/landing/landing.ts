import { Component } from '@angular/core';
import { CATALOG } from '../../data/catalog';
import type { Product } from '../../models';

@Component({
  selector: 'app-landing',
  standalone: false,
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {
  loading = true;
  loaded = false;

  readonly bestSellers: Product[] = CATALOG.slice(0, 6);

  onLoadDone(): void {
    this.loading = false;
    this.loaded = true;
  }
}
