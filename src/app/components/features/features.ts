import { Component } from '@angular/core';
import type { IconName } from '../ui-icon/ui-icon';

interface Feature {
  icon: IconName;
  title: string;
  text: string;
}

@Component({
  selector: 'app-features',
  standalone: false,
  templateUrl: './features.html',
  styleUrl: './features.css',
})
export class Features {
  readonly features: Feature[] = [
    { icon: 'scissors', title: 'Premium Fabrics', text: 'Carefully selected cotton, linen and blends sourced for comfort and longevity.' },
    { icon: 'shirt', title: 'Timeless Fit', text: 'Designed beyond seasonal trends to flatter, move and last season after season.' },
    { icon: 'returns', title: 'Easy Returns', text: 'Simple and stress-free 30-day returns on every order, no questions asked.' },
    { icon: 'truck', title: 'Fast Delivery', text: 'Reliable delivery across India with express options at checkout.' },
  ];
}
