import {
  Component,
  EventEmitter,
  HostListener,
  inject,
  Input,
  OnChanges,
  Output,
} from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-mobile-menu',
  standalone: false,
  templateUrl: './mobile-menu.html',
  styleUrl: './mobile-menu.css',
})
export class MobileMenu implements OnChanges {
  @Input() open = false;
  @Output() close = new EventEmitter<void>();

  readonly auth = inject(AuthService);
  readonly router = inject(Router);

  readonly links = [
    { label: 'Home', route: '/' },
    { label: 'Shop', route: '/shop' },
    { label: 'New Arrivals', route: '/new-arrivals' },
    { label: 'Collections', route: '/collections' },
    { label: 'About', route: '/about' },
  ];

  readonly utility = [
    { label: 'Wishlist', route: '/profile', fragment: 'wishlist' },
    { label: 'Profile', route: '/profile' },
    { label: 'Cart', route: '/cart' },
  ];

  ngOnChanges(): void {
    document.body.style.overflow = this.open ? 'hidden' : '';
  }

  @HostListener('document:keydown.escape', [])
  onEscape(): void {
    if (this.open) this.close.emit();
  }

  navigate(route: string, fragment?: string): void {
    this.close.emit();
    const isAuthed = this.auth.isAuthenticated();
    if (route === '/profile' && !isAuthed) {
      void this.router.navigate(['/login']);
      return;
    }
    if (fragment) {
      void this.router.navigate([route], { fragment });
    } else {
      void this.router.navigate([route]);
    }
  }
}
