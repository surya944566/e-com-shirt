import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { ShopService } from '../../services/shop.service';
import { ToastService } from '../../services/toast.service';
import type { Product } from '../../models';

@Component({
  selector: 'app-product-card',
  standalone: false,
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard implements OnInit {
  @Input() product!: Product;
  @Output() wishToggled = new EventEmitter<{ product: Product; wished: boolean }>();

  readonly shop = inject(ShopService);
  private readonly toast = inject(ToastService);

  wished = false;
  added = false;
  private addedTimer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.wished = this.shop.isWished(this.product.id);
  }

  get discount(): number {
    if (!this.product.originalPrice) return 0;
    return Math.round((1 - this.product.price / this.product.originalPrice) * 100);
  }

  toggleWish(): void {
    this.wished = this.shop.toggleWishlist(this.product);
    this.toast.show(this.wished ? 'Added to wishlist' : 'Removed from wishlist');
    this.wishToggled.emit({ product: this.product, wished: this.wished });
  }

  addToCart(): void {
    this.shop.addToCart(this.product);
    this.toast.show('Added to cart');
    this.added = true;
    clearTimeout(this.addedTimer);
    this.addedTimer = setTimeout(() => {
      this.added = false;
    }, 1500);
  }
}
