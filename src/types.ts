export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  longDescription?: string;
  features?: string[];
}

export interface Package {
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
}
