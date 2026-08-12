import { Component } from '@angular/core';
import type { IconName } from '../ui-icon/ui-icon';

interface FooterColumn {
  heading: string;
  links: string[];
}

interface SocialLink {
  name: string;
  icon: IconName;
}

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly columns: FooterColumn[] = [
    {
      heading: 'Shop',
      links: ['New Arrivals', 'Best Sellers', 'Collections', 'All Shirts'],
    },
    {
      heading: 'Help',
      links: ['Contact', 'Shipping', 'Returns', 'FAQ'],
    },
    {
      heading: 'Company',
      links: ['About', 'Our Story', 'Careers', 'Contact'],
    },
  ];

  readonly socials: SocialLink[] = [
    { name: 'Instagram', icon: 'instagram' },
    { name: 'Facebook', icon: 'facebook' },
    { name: 'Pinterest', icon: 'pinterest' },
  ];
}
