export type Language = 'ru' | 'en' | 'uz' | 'tr' | 'zh';

export interface LocalizedString {
  ru: string;
  en: string;
  uz: string;
  tr: string;
  zh: string;
}

export interface BerrySpec {
  label: LocalizedString;
  value: LocalizedString;
}

export interface Product {
  id: string;
  name: LocalizedString;
  latinName: string;
  variety: LocalizedString;
  description: LocalizedString;
  brix: string; // sugar content
  moisture: string;
  calibre: LocalizedString;
  freezingType: LocalizedString;
  packaging: LocalizedString[];
  shelfLife: LocalizedString;
  season: LocalizedString;
  color: string; // tailwind color prefix like 'rose' or 'red'
  image?: string;
}

export interface OrderItem {
  productId: string;
  quantity: number; // in kg
  packaging: string;
}

export interface OrderInquiry {
  id: string;
  customerName: string;
  companyName?: string;
  phone: string;
  email: string;
  country: string;
  items: OrderItem[];
  notes?: string;
  status: 'new' | 'contacted' | 'completed';
  createdAt: string;
}
