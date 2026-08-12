import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CATALOG, getProduct } from '../../data/catalog';
import { ShopService } from '../../services/shop.service';
import { ToastService } from '../../services/toast.service';
import type { Product } from '../../models';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  product?: Product;
  related: Product[] = [];
  selectedSize = 'M';
  selectedColor = '';
  qty = 1;
  wished = false;

  readonly sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  readonly stars = [0, 1, 2, 3, 4];

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly shop = inject(ShopService);
  private readonly toast = inject(ToastService);

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id') ?? '';
      this.product = getProduct(id);
      if (!this.product) {
        void this.router.navigate(['/shop']);
        return;
      }
      this.selectedColor = this.product.colors?.[0] ?? '';
      this.wished = this.shop.isWished(this.product.id);
      this.qty = 1;
      this.related = CATALOG.filter((product) => product.id !== id).slice(0, 4);
    });
  }

  get discount(): number {
    if (!this.product?.originalPrice) return 0;
    return Math.round((1 - this.product.price / this.product.originalPrice) * 100);
  }

  get reviewsCount(): number {
    return Math.round((this.product?.rating ?? 0) * 34);
  }

  get selectedColorLabel(): string {
    const color = this.selectedColor.toLowerCase();
    const map: Record<string, string> = {
      '#c9b698': 'Oat',
      '#3f3a36': 'Charcoal',
      '#8c7b5f': 'Sand',
      '#e8e2d8': 'Ivory',
      '#1c1c1c': 'Black',
      '#b98d5a': 'Bronze',
      '#d9d3c8': 'Stone',
      '#5b514a': 'Tobacco',
      '#2f2a27': 'Umber',
      '#f4f1ea': 'White',
      '#e0d8cc': 'Linen',
      '#7d6b58': 'Camel',
      '#6d1f1f': 'Oxblood',
      '#274a5e': 'Ink',
      '#5a5a4a': 'Olive',
    };
    return map[color] ?? 'Select';
  }

  addToCart(): void {
    if (!this.product) return;
    this.shop.addToCart(this.product, this.qty, this.selectedSize, this.selectedColor);
    this.toast.show('Added to cart');
  }

  buyNow(): void {
    if (!this.product) return;
    this.shop.addToCart(this.product, this.qty, this.selectedSize, this.selectedColor);
    void this.router.navigate(['/cart']);
  }

  toggleWish(): void {
    if (!this.product) return;
    this.wished = this.shop.toggleWishlist(this.product);
    this.toast.show(this.wished ? 'Added to wishlist' : 'Removed from wishlist');
  }

  back(): void {
    window.history.length > 1 ? window.history.back() : void this.router.navigate(['/']);
  }
}
