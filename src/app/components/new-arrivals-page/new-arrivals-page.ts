import { Component } from '@angular/core';
import { CATALOG } from '../../data/catalog';

@Component({
  selector: 'app-new-arrivals-page',
  standalone: false,
  templateUrl: './new-arrivals-page.html',
  styleUrl: './new-arrivals-page.css',
})
export class NewArrivalsPage {
  readonly products = CATALOG.filter((product) => product.badge === 'NEW');
}
