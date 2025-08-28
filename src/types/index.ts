export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  imageUrl?: string;
}

export interface Tour {
  id: string;
  title: Record<string, string>;
  description: Record<string, string>;
  price: number;
  duration: number;
  maxPeople: number;
  image: string;
  location: Record<string, string>;
  highlights: Record<string, string[]>;
  included: Record<string, string[]>;
}

export interface BookingStep {
  step: number;
  title: Record<string, string>;
  completed: boolean;
}

export interface Booking {
  id: string;
  tourId: string;
  userId: string;
  customerInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  tourDetails: {
    date: string;
    people: number;
    specialRequests?: string;
  };
  paymentInfo: {
    method: 'card' | 'cash' | 'transfer';
    amount: number;
  };
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface Language {
  code: string;
  name: string;
  flag: string;
}