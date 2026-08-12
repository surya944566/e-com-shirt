import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-page-hero',
  standalone: false,
  templateUrl: './page-hero.html',
  styleUrl: './page-hero.css',
})
export class PageHero {
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() accent = '';
  @Input() sub = '';
}
