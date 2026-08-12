import { Component } from '@angular/core';
import type { Collection } from '../../models';

@Component({
  selector: 'app-collection-section',
  standalone: false,
  templateUrl: './collection-section.html',
  styleUrl: './collection-section.css',
})
export class CollectionSection {
  readonly collections: Collection[] = [
    {
      name: 'Formal Shirts',
      description: 'Sharp, crisp and endlessly versatile.',
      image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=1000&q=80&auto=format&fit=crop',
      alt: 'Crisp formal white shirt on a wooden hanger',
    },
    {
      name: 'Casual Shirts',
      description: 'Relaxed fits for laid-back days.',
      image: 'https://images.unsplash.com/photo-1604006852748-903fccbc4019?w=900&q=80&auto=format&fit=crop',
      alt: 'Chambray casual shirt styled on a model',
    },
    {
      name: 'Linen Collection',
      description: 'Breathable, soft and effortless.',
      image: 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=900&q=80&auto=format&fit=crop',
      alt: 'Airy linen shirt in a natural tone',
    },
    {
      name: 'New Arrivals',
      description: 'Fresh drops, just in.',
      image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=900&q=80&auto=format&fit=crop',
      alt: 'New season mandarin collar shirt',
    },
  ];
}
