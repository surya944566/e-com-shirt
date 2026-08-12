import { Component, effect, HostListener, inject, signal } from '@angular/core';
import { ShopService } from '../../services/shop.service';
import { AuthService } from '../../services/auth.service';

interface NavLink {
  label: string;
  route: string;
  exact?: boolean;
}

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  readonly links: NavLink[] = [
    { label: 'Home', route: '/', exact: true },
    { label: 'Shop', route: '/shop' },
    { label: 'New Arrivals', route: '/new-arrivals' },
    { label: 'Collections', route: '/collections' },
    { label: 'About', route: '/about' },
  ];

  readonly shop = inject(ShopService);
  readonly auth = inject(AuthService);

  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);
  readonly bump = signal(false);

  private bumpTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    let firstRun = true;
    effect(() => {
      const count = this.shop.cartCount();
      if (firstRun) {
        firstRun = false;
        return;
      }
      if (count <= 0) return;
      this.bump.set(true);
      clearTimeout(this.bumpTimer);
      this.bumpTimer = setTimeout(() => this.bump.set(false), 480);
    });
  }

  @HostListener('window:scroll', [])
  onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
  }

  openMenu(): void {
    this.menuOpen.set(true);
  }
}
