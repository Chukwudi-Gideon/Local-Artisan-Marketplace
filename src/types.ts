export type Category = 'Electrician' | 'Carpenter' | 'Tailor' | 'Designer' | 'Mechanic';

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  date: string;
  comment: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface Service {
  id: string;
  name: string;
  price: string;
  description: string;
}

export interface Artisan {
  id: string;
  name: string;
  title: string;
  category: Category;
  avatar: string;
  rating: number;
  reviewCount: number;
  reviews: Review[];
  location: string;
  startingPrice: string;
  experience: string;
  about: string;
  verified: boolean;
  portfolio: PortfolioItem[];
  services: Service[];
  email: string;
  phone: string;
  isCustom?: boolean;
}

export interface QuoteRequest {
  id: string;
  artisanId: string;
  artisanName: string;
  customerName: string;
  customerEmail: string;
  serviceName: string;
  details: string;
  budget: string;
  preferredDate: string;
  createdAt: string;
  status: 'pending' | 'accepted' | 'declined' | 'completed';
  artisanNote?: string;
  customerReviewLeft?: boolean;
}
