import { Injectable, computed, signal } from '@angular/core';
import type { CartItem, Product } from '../models';

const CART_KEY = 'cart';
const WISH_KEY = 'wishlist';

@Injectable({ providedIn: 'root' })
export class ShopService {
  readonly cart = signal<CartItem[]>(this.readCart());
  readonly wishes = signal<string[]>(this.readWishes());

  readonly cartCount = computed(() =>
    this.cart().reduce((sum, item) => sum + item.qty, 0)
  );

  readonly wishlistCount = computed(() => this.wishes().length);

  readonly cartSubtotal = computed(() =>
    this.cart().reduce((sum, item) => sum + item.product.price * item.qty, 0)
  );

  readonly cartDiscount = computed(() =>
    this.cart().reduce((sum, item) => {
      if (!item.product.originalPrice) return sum;
      return sum + (item.product.originalPrice - item.product.price) * item.qty;
    }, 0)
  );

  readonly cartTotal = computed(
    () => this.cartSubtotal() - this.cartDiscount()
  );

  /* ------------------------------ Cart ------------------------------ */

  addToCart(product: Product, qty = 1, size?: string, color?: string): void {
    this.cart.update((items) => {
      const existing = items.find(
        (item) =>
          item.product.id === product.id &&
          item.size === size &&
          item.color === color
      );
      if (existing) {
        return items.map((item) =>
          item === existing ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...items, { product, qty, size, color }];
    });
    this.persistCart();
  }

  updateQty(productId: string, delta: number): void {
    this.cart.update((items) =>
      items
        .map((item) =>
          item.product.id === productId
            ? { ...item, qty: Math.max(1, item.qty + delta) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
    this.persistCart();
  }

  setQty(productId: string, qty: number): void {
    this.cart.update((items) =>
      items
        .map((item) =>
          item.product.id === productId
            ? { ...item, qty: Math.max(1, Math.min(99, qty)) }
            : item
        )
        .filter((item) => item.qty > 0)
    );
    this.persistCart();
  }

  removeFromCart(productId: string): void {
    this.cart.update((items) =>
      items.filter((item) => item.product.id !== productId)
    );
    this.persistCart();
  }

  /* ---------------------------- Wishlist ---------------------------- */

  isWished(productId: string): boolean {
    return this.wishes().includes(productId);
  }

  toggleWishlist(product: Product): boolean {
    let added = false;
    this.wishes.update((list) => {
      added = !list.includes(product.id);
      return added
        ? [...list, product.id]
        : list.filter((id) => id !== product.id);
    });
    this.persistWishes();
    return added;
  }

  /* ----------------------------- Storage ---------------------------- */

  private readCart(): CartItem[] {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private readWishes(): string[] {
    try {
      const raw = localStorage.getItem(WISH_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private persistCart(): void {
    localStorage.setItem(CART_KEY, JSON.stringify(this.cart()));
  }

  private persistWishes(): void {
    localStorage.setItem(WISH_KEY, JSON.stringify(this.wishes()));
  }
}
