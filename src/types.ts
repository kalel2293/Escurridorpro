export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar: string;
  quote: string;
  rating: number;
  date: string;
}

export interface Feature {
  id: string;
  num: string;
  title: string;
  description: string;
  iconName: string;
}

export interface PainPoint {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PurchaseDetails {
  name: string;
  phone: string;
  address: string;
  quantity: number;
  size: '85cm' | '95cm' | '105cm';
  accessories: boolean;
}

export interface PushNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  type: 'social' | 'stock' | 'system' | 'success';
}
