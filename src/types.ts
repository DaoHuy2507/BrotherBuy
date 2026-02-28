export interface User {
  id: number;
  email: string;
  role: 'user' | 'admin';
}

export interface Product {
  id: number;
  name: string;
  name_vi: string;
  description: string;
  description_vi: string;
  price: number;
  image_url: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: number;
  order_code: string;
  user_id: number;
  email?: string;
  total: number;
  address: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  created_at: string;
}

export interface Message {
  id: number;
  user_id: number;
  sender_id: number;
  sender_email: string;
  content: string;
  created_at: string;
}
