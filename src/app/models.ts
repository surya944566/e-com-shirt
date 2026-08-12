export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  rating: number;
  image: string;
  alt: string;
  badge?: string;
  colors?: string[];
  description?: string;
}

export interface Collection {
  name: string;
  description: string;
  image: string;
  alt: string;
}

export interface CartItem {
  product: Product;
  qty: number;
  size?: string;
  color?: string;
}

export interface Order {
  id: string;
  name: string;
  price: number;
  status: 'Delivered' | 'Shipped' | 'Processing';
}

export interface Address {
  id: string;
  label: string;
  name: string;
  phone: string;
  line: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}
