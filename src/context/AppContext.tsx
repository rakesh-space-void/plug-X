import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole, Charger, Booking, Review, Transaction } from '../types';

const generateID = () => Math.random().toString(36).substr(2, 9);
const DATA_VERSION = '1.5';

interface AppContextType {
  user: User | null;
  requestSignupOtp: (signupDetails: { email: string; mobileNumber?: string; role: UserRole; name?: string; licenseNumber?: string; licenseImage?: string; selfieImage?: string }) => void;
  verifySignupOtp: (enteredOtp: string) => boolean;
  login: (email: string, role: UserRole, name?: string, mobileNumber?: string, verifyDetails?: { licenseNumber: string, licenseImage: string, selfieImage?: string }) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  updateUser: (updates: Partial<User>) => void;
  chargers: Charger[];
  addCharger: (charger: Omit<Charger, 'id' | 'hostId' | 'isVerified' | 'reportsCount'>) => void;
  editCharger: (id: string, updates: Partial<Charger>) => void;
  deleteCharger: (id: string) => void;
  reportCharger: (id: string) => void;
  toggleChargerStatus: (id: string) => void;
  toggleFavorite: (chargerId: string) => void;
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'driverId' | 'status' | 'otp' | 'qrCode'>) => Booking;
  cancelBooking: (id: string) => void;
  updateBookingStatus: (id: string, status: 'Confirmed' | 'Completed' | 'Cancelled') => void;
  updateUserVerification: (licenseNumber: string, licenseImage: string, selfieImage?: string) => void;
  verifyViaDigilocker: (data: { licenseNumber: string; digilockerId: string }) => void;
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  notifications: boolean;
  setNotifications: (val: boolean) => void;
}

const initialChargers: Charger[] = [
  { id: 'c1', hostId: 'h1', name: 'Ludhiana Charger', location: 'Center, Ludhiana', lat: 30.9090, lng: 75.8516, image: '/images/charger_1.png', images: ['/images/charger_1.png', '/images/charger_2.png'], status: 'Available', pricePerHour: 150, rating: 4.8, vehicleTypes: ['Car'], isVerified: true, reportsCount: 0 },
  { id: 'c2', hostId: 'h1', name: 'Amritsar Charger', location: 'Golden Temple Area, Amritsar', lat: 31.6340, lng: 74.8723, image: '/images/charger_2.png', images: ['/images/charger_2.png', '/images/charger_3.png'], status: 'Available', pricePerHour: 130, rating: 4.9, vehicleTypes: ['Car', 'Scooter'], isVerified: true, reportsCount: 0 },
  { id: 'c3', hostId: 'h2', name: 'Jalandhar Charger', location: 'Model Town, Jalandhar', lat: 31.3260, lng: 75.5762, image: '/images/charger_3.png', images: ['/images/charger_3.png', '/images/charger_4.png'], status: 'Booked', pricePerHour: 120, rating: 4.5, vehicleTypes: ['Scooter', 'Bike'], isVerified: true, reportsCount: 0 },
  { id: 'c4', hostId: 'h3', name: 'Patiala Charger', location: 'Leela Bhawan, Patiala', lat: 30.3398, lng: 76.3869, image: '/images/charger_4.png', images: ['/images/charger_4.png', '/images/charger_5.png'], status: 'Available', pricePerHour: 160, rating: 4.7, vehicleTypes: ['Car'], isVerified: true, reportsCount: 0 },
  { id: 'c5', hostId: 'h4', name: 'Mohali Charger', location: 'Phase 7, Mohali', lat: 30.7046, lng: 76.7179, image: '/images/charger_5.png', images: ['/images/charger_5.png', '/images/charger_1.png'], status: 'Available', pricePerHour: 180, rating: 4.6, vehicleTypes: ['Car', 'Scooter'], isVerified: true, reportsCount: 0 },
  { id: 'c6', hostId: 'h5', name: 'Bathinda Charger', location: 'Ganesha Basti, Bathinda', lat: 30.2070, lng: 74.9455, image: '/images/charger_1.png', images: ['/images/charger_1.png', '/images/charger_3.png'], status: 'Available', pricePerHour: 110, rating: 4.4, vehicleTypes: ['Car', 'Bike'], isVerified: true, reportsCount: 0 },
  { id: 'c7', hostId: 'h6', name: 'Pathankot Charger', location: 'Mission Road, Pathankot', lat: 32.2733, lng: 75.6522, image: '/images/charger_2.png', images: ['/images/charger_2.png', '/images/charger_4.png'], status: 'Available', pricePerHour: 140, rating: 4.6, vehicleTypes: ['Car'], isVerified: true, reportsCount: 0 }
];

const initialReviews: Review[] = [
  { id: 'r1', fromUserId: 'u1', fromUserName: 'Arjun Singh', toUserId: undefined, chargerId: 'c1', chargerName: 'Ludhiana Charger', rating: 5, comment: 'Excellent charger! Fast and convenient. Highly recommend.', date: '2026-03-28', type: 'charger' },
  { id: 'r2', fromUserId: 'u2', fromUserName: 'Priya Sharma', toUserId: undefined, chargerId: 'c2', chargerName: 'Amritsar Charger', rating: 4, comment: 'Good experience. Location was easy to find. Will visit again.', date: '2026-03-22', type: 'charger' },
  { id: 'r3', fromUserId: 'u3', fromUserName: 'Rahul Verma', toUserId: undefined, chargerId: 'c1', chargerName: 'Ludhiana Charger', rating: 5, comment: 'Perfect charging spot. The host was very helpful.', date: '2026-03-15', type: 'charger' },
];

const initialTransactions: Transaction[] = [
  { id: 't1', date: '2026-03-28', amount: 200, type: 'earned', description: 'Charging Session - Ludhiana Charger' },
  { id: 't2', date: '2026-03-22', amount: 150, type: 'spent', description: 'Booking - Amritsar Charger' },
  { id: 't3', date: '2026-03-15', amount: 500, type: 'earned', description: 'Referral Bonus' },
  { id: 't4', date: '2026-03-10', amount: 120, type: 'spent', description: 'Booking - Jalandhar Charger' },
  { id: 't5', date: '2026-03-05', amount: 300, type: 'earned', description: 'Host Earnings - Session Payout' },
];

const defaultValue: AppContextType = {
  user: null, requestSignupOtp: () => {}, verifySignupOtp: () => false, login: () => {}, logout: () => {}, switchRole: () => {}, updateUser: () => {},
  chargers: [], addCharger: () => {}, editCharger: () => {}, deleteCharger: () => {},
  reportCharger: () => {}, toggleChargerStatus: () => {}, toggleFavorite: () => {},
  bookings: [], addBooking: () => ({ id: '', chargerId: '', driverId: '', date: '', timeSlot: '', durationHours: 0, totalPrice: 0, status: 'Confirmed', otp: '', qrCode: '' }),
  cancelBooking: () => {}, updateBookingStatus: () => {}, updateUserVerification: () => {}, verifyViaDigilocker: () => {},
  reviews: [], addReview: () => {},
  transactions: [], addTransaction: () => {},
  darkMode: true, toggleDarkMode: () => {},
  notifications: true, setNotifications: () => {}
};

const AppContext = createContext<AppContextType>(defaultValue);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [chargers, setChargers] = useState<Charger[]>(initialChargers);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotificationsState] = useState(true);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('plugx_user');
      if (savedUser) setUser(JSON.parse(savedUser));
      const savedChargers = localStorage.getItem('plugx_chargers');
      const savedBookings = localStorage.getItem('plugx_bookings');
      if (savedBookings) setBookings(JSON.parse(savedBookings));
      const savedReviews = localStorage.getItem('plugx_reviews');
      if (savedReviews) setReviews(JSON.parse(savedReviews));
      const savedTx = localStorage.getItem('plugx_transactions');
      if (savedTx) setTransactions(JSON.parse(savedTx));
      const savedDark = localStorage.getItem('plugx_dark');
      if (savedDark !== null) setDarkMode(JSON.parse(savedDark));
      const savedNotif = localStorage.getItem('plugx_notif');
      if (savedNotif !== null) setNotificationsState(JSON.parse(savedNotif));
      const currentVersion = localStorage.getItem('plugx_data_version');
      if (currentVersion !== DATA_VERSION) {
        setChargers(initialChargers);
        localStorage.setItem('plugx_data_version', DATA_VERSION);
      } else if (savedChargers) {
        setChargers(JSON.parse(savedChargers));
      }
    } catch (e) {
      console.error('Failed to load state:', e);
    }
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('plugx_user', JSON.stringify(user));
    else localStorage.removeItem('plugx_user');
  }, [user]);
  useEffect(() => { localStorage.setItem('plugx_chargers', JSON.stringify(chargers)); }, [chargers]);
  useEffect(() => { localStorage.setItem('plugx_bookings', JSON.stringify(bookings)); }, [bookings]);
  useEffect(() => { localStorage.setItem('plugx_reviews', JSON.stringify(reviews)); }, [reviews]);
  useEffect(() => { localStorage.setItem('plugx_transactions', JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem('plugx_dark', JSON.stringify(darkMode)); }, [darkMode]);
  useEffect(() => { localStorage.setItem('plugx_notif', JSON.stringify(notifications)); }, [notifications]);

  // Apply dark mode class to root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const requestSignupOtp = (signupDetails: { email: string; mobileNumber?: string; role: UserRole; name?: string; licenseNumber?: string; licenseImage?: string; selfieImage?: string }) => {
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    const qrData = `PLUGX-SIGNUP-OTP:${otp}-${signupDetails.email}`;
    const tempUser: User = {
      id: generateID(),
      name: signupDetails.name || signupDetails.email.split('@')[0],
      email: signupDetails.email,
      mobileNumber: signupDetails.mobileNumber,
      role: signupDetails.role,
      balance: 1250,
      points: 720,
      licenseNumber: signupDetails.licenseNumber,
      licenseImage: signupDetails.licenseImage,
      selfieImage: signupDetails.selfieImage,
      isVerified: !!signupDetails.licenseNumber && !!signupDetails.licenseImage,
      awaitingSignupOtp: true,
      signupOtp: otp,
      signupQrData: qrData,
      notificationsEnabled: true,
      profilePublic: true,
    };
    setUser(tempUser);
    // Simulate sending OTP
    console.log(`OTP ${otp} sent to ${signupDetails.email} / ${signupDetails.mobileNumber}`);
  };

  const verifySignupOtp = (enteredOtp: string): boolean => {
    if (user?.awaitingSignupOtp && user.signupOtp === enteredOtp) {
      setUser({ ...user, awaitingSignupOtp: false, signupOtp: undefined, signupQrData: undefined });
      return true;
    }
    return false;
  };

  const login = (email: string, role: UserRole, name?: string, mobileNumber?: string, verifyDetails?: { licenseNumber: string, licenseImage: string, selfieImage?: string }) => {
    // Legacy login for direct login (no OTP)
    setUser({ id: generateID(), name: name || email.split('@')[0], email, mobileNumber, role, balance: 1250, points: 720, isVerified: !!verifyDetails, notificationsEnabled: true, profilePublic: true, ...(verifyDetails || {}) });
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) setUser({ ...user, ...updates });
  };

  const updateUserVerification = (licenseNumber: string, licenseImage: string, selfieImage?: string) => {
    if (user) setUser({ ...user, licenseNumber, licenseImage, selfieImage, isVerified: true });
  };

  const verifyViaDigilocker = (data: { licenseNumber: string; digilockerId: string }) => {
    if (user) {
      setUser({ 
        ...user, 
        licenseNumber: data.licenseNumber,
        digilockerId: data.digilockerId,
        verificationMethod: 'digilocker' as const,
        digilockerVerified: true,
        isVerified: true 
      });
    }
  };

  const logout = () => setUser(null);
  const switchRole = (role: UserRole) => { if (user) setUser({ ...user, role }); };

  const addCharger = (chargerData: Omit<Charger, 'id' | 'hostId' | 'isVerified' | 'reportsCount'>) => {
    if (!user) return;
    const newCharger: Charger = { ...chargerData, id: generateID(), hostId: user.id, isVerified: false, reportsCount: 0 };
    setChargers([...chargers, newCharger]);
  };

  const editCharger = (id: string, updates: Partial<Charger>) => {
    setChargers(chargers.map((c) => c.id === id ? { ...c, ...updates } : c));
  };

  const deleteCharger = (id: string) => {
    setChargers(chargers.filter((c) => c.id !== id));
  };

  const reportCharger = (id: string) => {
    setChargers(chargers.map((c: Charger) => {
      if (c.id === id) {
        const newCount = c.reportsCount + 1;
        return { ...c, reportsCount: newCount, status: newCount >= 3 ? 'Under Review' : c.status };
      }
      return c;
    }));
  };

  const toggleChargerStatus = (id: string) => {
    setChargers(chargers.map((c) => c.id === id ? { ...c, status: c.status === 'Available' ? 'Booked' : 'Available' } : c));
  };

  const toggleFavorite = (chargerId: string) => {
    setChargers(chargers.map((c) => c.id === chargerId ? { ...c, isFavorite: !c.isFavorite } : c));
  };

  const addBooking = (bookingData: Omit<Booking, 'id' | 'driverId' | 'status' | 'otp' | 'qrCode'>) => {
    if (!user) throw new Error('Must be logged in');
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    const qrCode = `PLUGX-BOOKING-${otp}-${bookingData.chargerId}-${Date.now()}`;
    const newBooking: Booking = { ...bookingData, id: generateID(), driverId: user.id, status: 'Confirmed', otp, qrCode };
    setBookings([...bookings, newBooking]);
    setChargers(chargers.map((c) => c.id === bookingData.chargerId ? { ...c, status: 'Booked' } : c));
    setUser({ ...user, balance: user.balance - bookingData.totalPrice });
    const newTx: Transaction = { id: generateID(), date: bookingData.date, amount: bookingData.totalPrice, type: 'spent', description: `Booking - ${bookingData.chargerName || 'Charger'}` };
    setTransactions(prev => [newTx, ...prev]);
    return newBooking;
  };

  const cancelBooking = (id: string) => {
    setBookings(bookings.map((b) => b.id === id ? { ...b, status: 'Cancelled' } : b));
  };

  const updateBookingStatus = (id: string, status: 'Confirmed' | 'Completed' | 'Cancelled') => {
    setBookings(bookings.map((b) => b.id === id ? { ...b, status } : b));
  };

  const addReview = (reviewData: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = { ...reviewData, id: generateID(), date: new Date().toISOString().split('T')[0] };
    setReviews([newReview, ...reviews]);
  };

  const addTransaction = (tx: Omit<Transaction, 'id'>) => {
    setTransactions(prev => [{ ...tx, id: generateID() }, ...prev]);
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);
  const setNotifications = (val: boolean) => setNotificationsState(val);

  const value: AppContextType = {
    user, requestSignupOtp, verifySignupOtp, login, logout, switchRole, updateUser,
    chargers, addCharger, editCharger, deleteCharger, reportCharger, toggleChargerStatus, toggleFavorite,
    bookings, addBooking, cancelBooking, updateBookingStatus,
    updateUserVerification,
    verifyViaDigilocker,
    reviews, addReview,
    transactions, addTransaction,
    darkMode, toggleDarkMode,
    notifications, setNotifications
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext) as AppContextType;
  return context;
};
