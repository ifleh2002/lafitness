import { 
  Waves, 
  Dumbbell, 
  Users, 
  Wifi, 
  Baby, 
  Timer, 
  Lock, 
  MapPin 
} from 'lucide-react';
import { Amenity, Review, PricingPlan } from './types';

export const CLUB_INFO = {
  name: "LA Fitness Newark",
  address: "237 S Orange Ave, Newark, NJ 07103",
  phone: "(862) 229-1679",
  hours: {
    weekdays: "Mon-Thu 5am-11pm, Fri 5am-10pm",
    weekend: "Sat-Sun 8am-8pm"
  },
  mapLink: "https://maps.app.goo.gl/nvnsJWDAXdDXCLV96"
};

export const AMENITIES: Amenity[] = [
  {
    id: 'pool',
    title: 'Indoor Lap Pool',
    description: 'Heated indoor pool for lap swimming and low-impact cardio.',
    icon: Waves
  },
  {
    id: 'basketball',
    title: 'Basketball Courts',
    description: 'Full-size court for pick-up games, leagues, and recreational play.',
    icon: Dumbbell
  },
  {
    id: 'classes',
    title: 'Group Fitness',
    description: 'Zumba, Yoga, Cycle, and more included with your membership.',
    icon: Users
  },
  {
    id: 'sauna',
    title: 'Sauna & Spa',
    description: 'Relax and recover in our whirlpool spa and sauna facilities.',
    icon: Timer
  },
  {
    id: 'kids',
    title: 'Kids Klub',
    description: 'Convenient babysitting services while you workout.',
    icon: Baby
  },
  {
    id: 'wifi',
    title: 'Premium Amenities',
    description: 'Free Wi-Fi, spacious locker rooms, and showers.',
    icon: Wifi
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: "Michael R.",
    rating: 5,
    text: "Great facility. The pool is always clean and the basketball court is a huge plus. Staff is super friendly.",
    role: "Local Resident"
  },
  {
    id: '2',
    name: "Sarah J.",
    rating: 5,
    text: "Love the Zumba classes here! The instructors have so much energy. Definitely the best gym in University Heights.",
    role: "Member since 2022"
  },
  {
    id: '3',
    name: "David K.",
    rating: 4,
    text: "Spacious layout, lots of squat racks and cardio machines. Never have to wait long for equipment.",
    role: "Professional"
  }
];

export const PLANS: PricingPlan[] = [
  {
    name: "Single Club",
    price: "$34.99",
    features: [
      "Access to Newark Club Only",
      "Group Fitness Classes Included",
      "Basketball & Pool Access",
      "Free Fitness Assessment"
    ]
  },
  {
    name: "Multi Club Access",
    price: "$39.99",
    features: [
      "Access to All Clubs Nationwide",
      "Bring 2 Guests per visit",
      "Group Fitness Classes Included",
      "Racquetball & Basketball",
      "Pool, Spa & Sauna"
    ],
    recommended: true
  }
];