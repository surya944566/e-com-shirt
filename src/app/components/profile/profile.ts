import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import type { Address, Order, Product } from '../../models';
import { CATALOG } from '../../data/catalog';
import { AuthService } from '../../services/auth.service';
import { ShopService } from '../../services/shop.service';
import { ToastService } from '../../services/toast.service';
import type { IconName } from '../ui-icon/ui-icon';

type Tab = 'overview' | 'orders' | 'wishlist' | 'addresses' | 'settings';

interface ProfileInfo {
  name: string;
  username: string;
  email: string;
  phone: string;
}

interface NavItem {
  id: Tab;
  label: string;
  icon: IconName;
}

const PROFILE_KEY = 'profile';
const ADDRESSES_KEY = 'addresses';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  activeTab: Tab = 'overview';

  profile: ProfileInfo = {
    name: 'User',
    username: 'user',
    email: 'user@example.com',
    phone: '+91 XXXXX XXXXX',
  };

  addresses: Address[] = [
    {
      id: 'addr-home',
      label: 'Home',
      name: 'User',
      phone: '+91 XXXXX XXXXX',
      line: 'Madurai, Tamil Nadu',
      city: 'Madurai',
      state: 'Tamil Nadu',
      pincode: '625001',
      country: 'India',
    },
  ];

  readonly totalOrders = 12;
  readonly orders: Order[] = [
    { id: 'ORD-1024', name: 'Classic Oxford Shirt', price: 1499, status: 'Delivered' },
    { id: 'ORD-1025', name: 'Premium Linen Shirt', price: 1799, status: 'Shipped' },
    { id: 'ORD-1026', name: 'Relaxed Overshirt', price: 1999, status: 'Processing' },
  ];

  readonly navItems: NavItem[] = [
    { id: 'overview', label: 'Overview', icon: 'home' },
    { id: 'orders', label: 'Orders', icon: 'package' },
    { id: 'wishlist', label: 'Wishlist', icon: 'heart' },
    { id: 'addresses', label: 'Addresses', icon: 'map-pin' },
    { id: 'settings', label: 'Account Settings', icon: 'settings' },
  ];

  readonly shop = inject(ShopService);
  readonly auth = inject(AuthService);

  private readonly toast = inject(ToastService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  editOpen = false;
  editForm: ProfileInfo = { name: '', username: '', email: '', phone: '' };

  addressOpen = false;
  private editingAddressId: string | null = null;
  addressForm = {
    label: 'Home',
    name: '',
    phone: '',
    line: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India',
  };

  password = { current: '', next: '', confirm: '' };
  notif = { order: true, promo: true, sms: false };

  constructor() {
    this.profile = this.readProfile();
    this.addresses = this.readAddresses();

    this.route.fragment.subscribe((fragment) => {
      if (fragment === 'wishlist') {
        this.activeTab = 'wishlist';
      }
    });
  }

  get displayName(): string {
    return this.profile.name || 'User';
  }

  get initial(): string {
    return this.displayName.charAt(0).toUpperCase();
  }

  get wishlistProducts(): Product[] {
    return CATALOG.filter((product) => this.shop.isWished(product.id));
  }

  setTab(tab: Tab): void {
    this.activeTab = tab;
  }

  logout(): void {
    this.auth.logout();
    this.toast.show('You have been logged out.');
    void this.router.navigate(['/login']);
  }

  /* --------------------------- Edit profile --------------------------- */

  openEdit(): void {
    this.editForm = { ...this.profile };
    this.editOpen = true;
  }

  closeEdit(): void {
    this.editOpen = false;
  }

  saveEdit(): void {
    this.profile = { ...this.editForm };
    this.persistProfile();
    this.editOpen = false;
    this.toast.show('Profile updated');
  }

  /* ----------------------------- Addresses ---------------------------- */

  openNewAddress(): void {
    this.editingAddressId = null;
    this.addressForm = {
      label: 'Home',
      name: '',
      phone: '',
      line: '',
      city: '',
      state: '',
      pincode: '',
      country: 'India',
    };
    this.addressOpen = true;
  }

  openEditAddress(address: Address): void {
    this.editingAddressId = address.id;
    this.addressForm = {
      label: address.label,
      name: address.name,
      phone: address.phone,
      line: address.line,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      country: address.country,
    };
    this.addressOpen = true;
  }

  closeAddress(): void {
    this.addressOpen = false;
  }

  saveAddress(): void {
    const { label, name, phone, line, city, state, pincode, country } = this.addressForm;
    if (!name.trim() || !line.trim() || !city.trim() || !pincode.trim()) {
      this.toast.show('Please fill in all required fields.', 'error');
      return;
    }
    const address: Address = {
      id: this.editingAddressId ?? `addr-${Date.now()}`,
      label: label.trim() || 'Home',
      name: name.trim(),
      phone: phone.trim() || '+91 XXXXX XXXXX',
      line: line.trim(),
      city: city.trim(),
      state: state.trim(),
      pincode: pincode.trim(),
      country: country.trim() || 'India',
    };

    this.addresses = this.editingAddressId
      ? this.addresses.map((item) => (item.id === address.id ? address : item))
      : [...this.addresses, address];
    this.persistAddresses();
    this.addressOpen = false;
    this.toast.show(this.editingAddressId ? 'Address updated' : 'Address saved');
  }

  deleteAddress(id: string): void {
    this.addresses = this.addresses.filter((item) => item.id !== id);
    this.persistAddresses();
    this.toast.show('Address removed');
  }

  /* ----------------------------- Password ----------------------------- */

  savePassword(): void {
    if (!this.password.current || !this.password.next) {
      this.toast.show('Please fill in your password details.', 'error');
      return;
    }
    if (this.password.next !== this.password.confirm) {
      this.toast.show('New passwords do not match.', 'error');
      return;
    }
    this.password = { current: '', next: '', confirm: '' };
    this.toast.show('Password updated successfully');
  }

  /* ------------------------------ Storage ------------------------------ */

  private readProfile(): ProfileInfo {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) return { ...this.profile };
      return { ...this.profile, ...JSON.parse(raw) };
    } catch {
      return { ...this.profile };
    }
  }

  private persistProfile(): void {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(this.profile));
  }

  private readAddresses(): Address[] {
    try {
      const raw = localStorage.getItem(ADDRESSES_KEY);
      if (!raw) return [...this.addresses];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [...this.addresses];
    } catch {
      return [...this.addresses];
    }
  }

  private persistAddresses(): void {
    localStorage.setItem(ADDRESSES_KEY, JSON.stringify(this.addresses));
  }
}
