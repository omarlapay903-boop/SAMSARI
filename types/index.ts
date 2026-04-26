export interface User {
  id: string;
  email: string;
  role: "particulier" | "artisan" | "admin";
  firstName: string;
  lastName: string;
  phone?: string;
  avatarUrl?: string;
}

export interface Artisan {
  userId: string;
  companyName?: string;
  description?: string;
  yearsExperience: number;
  isVerified: boolean;
  avgRating: number;
  totalReviews: number;
  user: User;
  categories: Category[];
  interventionZones: InterventionZone[];
}

export interface Category {
  id: string;
  name: string;
  iconUrl?: string;
}

export interface InterventionZone {
  id: string;
  city: string;
  latitude: number;
  longitude: number;
  radiusKm: number;
}

export interface ServiceRequest {
  id: string;
  title: string;
  description: string;
  photos: string[];
  budgetMin?: number;
  budgetMax?: number;
  urgency: string;
  status: string;
  city: string;
  latitude?: number;
  longitude?: number;
  createdAt: string;
}

export interface Quote {
  id: string;
  amount: number;
  description: string;
  estimatedDuration?: string;
  status: string;
  artisan: Artisan;
}

export interface Booking {
  id: string;
  scheduledDate: string;
  status: string;
  address: string;
  notes?: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}

export interface Review {
  id: string;
  rating: number;
  comment?: string;
  createdAt: string;
  reviewer: User;
}

