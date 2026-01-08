import { LucideIcon } from 'lucide-react';

export interface Amenity {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  role?: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  features: string[];
  recommended?: boolean;
}