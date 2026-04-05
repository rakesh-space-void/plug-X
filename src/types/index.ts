export type UserRole = 'driver' | 'host' | 'admin' | null;

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  mobileNumber?: string;
  role: UserRole;
  balance: number;
  points: number;
  licenseNumber?: string;
  licenseImage?: string;
  selfieImage?: string;
  profileImage?: string;
  verificationMethod?: 'manual' | 'digilocker';
  digilockerId?: string;
  digilockerVerified?: boolean;
  isVerified: boolean;
  awaitingSignupOtp?: boolean;
  signupOtp?: string;
  signupQrData?: string;
  notificationsEnabled?: boolean;
  profilePublic?: boolean;
}

export type ChargerStatus = 'Available' | 'Booked';
export type VehicleType = 'Car' | 'Scooter' | 'Bike';

export interface Charger {
  id: string;
  hostId: string;
  name: string;
  location: string;
  lat: number;
  lng: number;
  image: string;
  images?: string[];
  description?: string;
  status: ChargerStatus | 'Under Review';
  pricePerHour: number;
  rating: number;
  vehicleTypes: VehicleType[];
  isVerified: boolean;
  reportsCount: number;
  isFavorite?: boolean;
}

export interface Booking {
  id: string;
  chargerId: string;
  chargerName?: string;
  chargerLocation?: string;
  driverId: string;
  date: string;
  timeSlot: string;
  durationHours: number;
  totalPrice: number;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  otp: string;
  qrCode?: string;
}

export interface Review {
  id: string;
  fromUserId: string;
  fromUserName: string;
  toUserId?: string;
  chargerId?: string;
  chargerName?: string;
  rating: number;
  comment: string;
  date: string;
  type: 'charger' | 'driver';
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  type: 'earned' | 'spent';
  description: string;
}
