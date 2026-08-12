import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ShopService } from '../../services/shop.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  readonly shop = inject(ShopService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  get items() {
    return this.shop.cart();
  }

  get subtotal(): number {
    return this.shop.cartSubtotal();
  }

  get discount(): number {
    return this.shop.cartDiscount();
  }

  get total(): number {
    return this.shop.cartTotal();
  }

  updateQty(productId: string, delta: number): void {
    this.shop.updateQty(productId, delta);
  }

  removeItem(productId: string): void {
    this.shop.removeFromCart(productId);
    this.toast.show('Removed from cart', 'info');
  }

  checkout(): void {
    this.toast.show('Checkout coming soon.', 'info');
  }

  explore(): void {
    void this.router.navigate(['/shop']);
  }
}
