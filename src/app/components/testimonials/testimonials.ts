import { Component } from '@angular/core';

interface Testimonial {
  quote: string;
  name: string;
  city: string;
  initials: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: false,
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials {
  readonly testimonials: Testimonial[] = [
    {
      quote:
        'Excellent quality and the fit is perfect. The fabric feels premium — I have stopped buying anything else for work.',
      name: 'Arjun Mehta',
      city: 'Mumbai',
      initials: 'AM',
    },
    {
      quote:
        'The linen shirts are a game changer in summer. Breezy, crisp and they somehow get better after every wash.',
      name: 'Rohan Kulkarni',
      city: 'Bengaluru',
      initials: 'RK',
    },
    {
      quote:
        'Ordered three on Monday, wearing one by Wednesday. Delivery was fast and the returns were genuinely effortless.',
      name: 'Karthik Iyer',
      city: 'Chennai',
      initials: 'KI',
    },
  ];
}
