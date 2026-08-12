import { Component } from '@angular/core';

@Component({
  selector: 'app-announcement-bar',
  standalone: false,
  templateUrl: './announcement-bar.html',
  styleUrl: './announcement-bar.css',
})
export class AnnouncementBar {
  readonly items = [
    'Free shipping on orders over ₹1,999',
    'Premium fabrics',
    'Easy returns',
    'New season edit is live',
  ];
}
