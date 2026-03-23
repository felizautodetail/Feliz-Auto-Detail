import { Car, Shield, Sparkles, SprayCan, Truck, Users } from 'lucide-react';
import { Package, Service } from './types';

export const SERVICES: Service[] = [
  {
    id: 'interior',
    name: 'Interior Detailing',
    description: 'Deep vacuum, steam cleaning, and leather conditioning for a like-new cabin.',
    icon: 'Sparkles',
  },
  {
    id: 'exterior',
    name: 'Exterior Detailing',
    description: 'Hand wash, clay bar treatment, and machine polish for a brilliant shine.',
    icon: 'SprayCan',
  },
  {
    id: 'full-detail',
    name: 'Full Detail Packages',
    description: 'The ultimate transformation for both inside and out.',
    icon: 'Car',
  },
  {
    id: 'ceramic-coating',
    name: 'Ceramic Coating',
    description: 'Long-term protection and hydrophobic properties for your paint.',
    icon: 'Shield',
  },
  {
    id: 'paint-correction',
    name: 'Paint Correction',
    description: 'Remove swirls, scratches, and oxidation to restore clarity.',
    icon: 'Sparkles',
  },
  {
    id: 'fleet',
    name: 'Fleet Services',
    description: 'Professional maintenance plans for your business vehicles.',
    icon: 'Truck',
  },
];

export const PACKAGES: Package[] = [
  {
    name: 'Bronze',
    price: '$149+',
    description: 'Essential care for a clean car.',
    features: ['Hand Wash & Dry', 'Interior Vacuum', 'Window Cleaning', 'Tire Dressing'],
  },
  {
    name: 'Silver',
    price: '$249+',
    description: 'Comprehensive detailing for daily drivers.',
    features: ['Everything in Bronze', 'Clay Bar Treatment', 'Interior Steam Cleaning', 'Leather Conditioning', 'Spray Wax'],
    isPopular: true,
  },
  {
    name: 'Gold',
    price: '$399+',
    description: 'Premium restoration and protection.',
    features: ['Everything in Silver', 'Machine Polish', 'Engine Bay Cleaning', 'Fabric Protection', '6-Month Sealant'],
  },
];

export const REVIEWS = [
  {
    id: '1',
    name: 'Michael R.',
    rating: 5,
    text: 'Feliz Auto Detail is the best! They came to my office and made my SUV look brand new. Highly recommend their Silver package.',
    date: '2 weeks ago',
  },
  {
    id: '2',
    name: 'Sarah J.',
    rating: 5,
    text: 'The ceramic coating they applied is incredible. Water just beads right off. Professional and punctual service.',
    date: '1 month ago',
  },
  {
    id: '3',
    name: 'David L.',
    rating: 5,
    text: 'Experience the FELIZ difference indeed! My interior was a mess from the kids, and they worked magic on it.',
    date: '3 weeks ago',
  },
];

export const SERVICE_AREAS = [
  'San Francisco',
  'Oakland',
  'Berkeley',
  'San Mateo',
  'Palo Alto',
  'Walnut Creek',
  'San Rafael',
];
