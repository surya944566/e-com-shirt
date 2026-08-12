import { Component, Input } from '@angular/core';
import type { Collection } from '../../models';

@Component({
  selector: 'app-collection-card',
  standalone: false,
  templateUrl: './collection-card.html',
  styleUrl: './collection-card.css',
})
export class CollectionCard {
  @Input() collection!: Collection;
  @Input() wide = false;
}
