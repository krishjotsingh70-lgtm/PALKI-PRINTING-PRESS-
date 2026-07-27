export interface Product {
  id: string;
  name: string;
  category: 'wedding' | 'sweets' | 'rigid' | 'corporate';
  pricePerUnit: number;
  moq: number;
  rating: number;
  reviewCount: number;
  tag?: string;
  image: string;
  description: string;
  features: string[];
  dimensions: string;
  materials: string[];
  finishOptions: string[];
  insertTypes: string[];
}

export interface CustomQuoteConfig {
  boxStyle: string;
  length: number;
  width: number;
  height: number;
  materialFinish: string;
  foilType: string;
  insertType: string;
  quantity: number;
  customLogo: boolean;
  notes: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  companyOrEvent: string;
  comment: string;
  rating: number;
  date: string;
  avatar: string;
}
