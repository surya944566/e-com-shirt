import { Component } from '@angular/core';
import { CATALOG } from '../../data/catalog';

@Component({
  selector: 'app-shop-page',
  standalone: false,
  templateUrl: './shop-page.html',
  styleUrl: './shop-page.css',
})
export class ShopPage {
  readonly products = CATALOG;
}
