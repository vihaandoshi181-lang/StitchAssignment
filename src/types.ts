export type MenuCategoryId =
  | 'all'
  | 'fresh-fruits'
  | 'bowls'
  | 'salads'
  | 'juices'
  | 'sprouts'
  | 'platters'
  | 'post-workout'
  | 'seasonal';

export type PageRoute = 'home' | 'menu';

export interface SizeOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface AddonOption {
  id: string;
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  description: string;
  ingredients: string[];
  servingInfo: string;
  image: string;
  featured?: boolean;
  tag?: string;
  sizes: SizeOption[];
  addons: AddonOption[];
}

export interface CartItem {
  cartKey: string;
  item: MenuItem;
  size: SizeOption;
  addons: AddonOption[];
  notes: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderDetails {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  slot: string;
  paymentMethod: 'COD' | 'UPI';
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  placedAt: string;
}
