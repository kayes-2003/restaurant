export type UserRole = "customer" | "admin";

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  avatar_url?: string;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image_url?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category_id: string;
  category?: Category;
  is_available: boolean;
  is_featured: boolean;
  tags: string[];
  created_at: string;
}

export interface CartItem {
  id: string;
  menu_item_id: string;
  menu_item: MenuItem;
  quantity: number;
  special_instructions?: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
}

export interface Order {
  id: string;
  user_id: string;
  items: CartItem[];
  status: "pending" | "confirmed" | "preparing" | "ready" | "delivered" | "cancelled";
  subtotal: number;
  tax: number;
  total: number;
  payment_intent_id?: string;
  delivery_address?: string;
  created_at: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  is_active: boolean;
  created_at: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  discount_percent?: number;
  discount_amount?: number;
  code?: string;
  valid_until: string;
  is_active: boolean;
  image_url?: string;
}