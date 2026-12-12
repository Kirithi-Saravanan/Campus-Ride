"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  UserProfile, 
  Ride, 
  BookingRequest, 
  RecurringCommute, 
  Review, 
  NotificationItem, 
  SafetyReport, 
  UserRole 
} from '@/types';
import { 
  INITIAL_CURRENT_USER, 
  INITIAL_RIDES, 
  INITIAL_BOOKINGS, 
  INITIAL_RECURRING, 
  INITIAL_REVIEWS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_REPORTS 
} from '@/data/mockData';

interface Toast {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

interface CampusContextType {
  currentUser: UserProfile;
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  rides: Ride[];
  bookings: BookingRequest[];
  recurringCommutes: RecurringCommute[];
  reviews: Review[];
  notifications: NotificationItem[];
  reports: SafetyReport[];
  toasts: Toast[];
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
  
  // Actions
  requestSeat: (rideId: string, seats: number, pickup: string, drop: string, message?: string) => boolean;
  acceptBooking: (requestId: string) => void;
  rejectBooking: (requestId: string) => void;
  cancelBooking: (requestId: string) => void;
  publishRide: (newRide: Omit<Ride, 'id' | 'driverId' | 'driverName' | 'driverAvatar' | 'driverCollege' | 'driverRating' | 'driverReviewsCount' | 'isDriverVerified' | 'compatibilityScore' | 'compatibilityReasons'>) => string;
  cancelRide: (rideId: string) => void;
  completeRide: (rideId: string) => void;
  updateCurrentUserProfile: (profileUpdate: Partial<UserProfile>) => void;
  addRecurringCommute: (commute: Omit<RecurringCommute, 'id' | 'userId' | 'matchedPeersCount'>) => void;
  toggleRecurringCommute: (id: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  submitSafetyReport: (targetUserId: string, targetUserName: string, category: SafetyReport['category'], description: string) => void;
  submitDriverVerification: (license: string, plate: string) => void;
  addReview: (toUserId: string, rating: number, comment: string, tag: 'Driver' | 'Passenger') => void;
  resetDemoData: () => void;
}

const CampusContext = createContext<CampusContextType | undefined>(undefined);

export function CampusProvider({ children }: { children: React.ReactNode }) {
  const [isClient, setIsClient] = useState(false);
  const [activeRole, setActiveRole] = useState<UserRole>('student');
  const [currentUser, setCurrentUser] = useState<UserProfile>(INITIAL_CURRENT_USER);
  const [rides, setRides] = useState<Ride[]>(INITIAL_RIDES);
  const [bookings, setBookings] = useState<BookingRequest[]>(INITIAL_BOOKINGS);
  const [recurringCommutes, setRecurringCommutes] = useState<RecurringCommute[]>(INITIAL_RECURRING);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [reports, setReports] = useState<SafetyReport[]>(INITIAL_REPORTS);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Hydrate from localStorage if present
  useEffect(() => {
    setIsClient(true);
    try {
      const savedUser = localStorage.getItem('campusride_user');
      const savedRides = localStorage.getItem('campusride_rides');
      const savedBookings = localStorage.getItem('campusride_bookings');
      const savedRole = localStorage.getItem('campusride_role');

      if (savedUser) setCurrentUser(JSON.parse(savedUser));
      if (savedRides) setRides(JSON.parse(savedRides));
      if (savedBookings) setBookings(JSON.parse(savedBookings));
      if (savedRole === 'student' || savedRole === 'admin') setActiveRole(savedRole);
    } catch {
      // LocalStorage error fallback
    }
  }, []);

  // Sync back to localStorage
  useEffect(() => {
    if (!isClient) return;
    try {
      localStorage.setItem('campusride_user', JSON.stringify(currentUser));
      localStorage.setItem('campusride_rides', JSON.stringify(rides));
      localStorage.setItem('campusride_bookings', JSON.stringify(bookings));
      localStorage.setItem('campusride_role', activeRole);
    } catch {
      // Ignore write errors
    }
  }, [currentUser, rides, bookings, activeRole, isClient]);

  const showToast = (title: string, message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const requestSeat = (rideId: string, seats: number, pickup: string, drop: string, message?: string): boolean => {
    const targetRide = rides.find(r => r.id === rideId);
    if (!targetRide || targetRide.availableSeats < seats) {
      showToast('Booking Failed', 'Not enough seats available on this ride.', 'error');
      return false;
    }

    const newRequest: BookingRequest = {
      id: `req-${Date.now()}`,
      rideId,
      passengerId: currentUser.id,
      passengerName: currentUser.name,
      passengerAvatar: currentUser.avatar,
      passengerCollege: currentUser.college,
      passengerRating: currentUser.rating,
      isPassengerVerified: currentUser.isStudentVerified,
      seatsBooked: seats,
      pickupLocation: pickup,
      dropLocation: drop,
      status: 'pending',
      requestedAt: 'Just now',
      fareCalculated: targetRide.pricePerSeat * seats,
      messageToDriver: message
    };

    setBookings(prev => [newRequest, ...prev]);

    // Add driver notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      type: 'booking_request',
      title: 'New Seat Request',
      message: `${currentUser.name} requested ${seats} seat(s) for your trip to ${targetRide.destination}.`,
      timestamp: 'Just now',
      read: false,
      relatedRideId: rideId,
      relatedRequestId: newRequest.id
    };
    setNotifications(prev => [newNotif, ...prev]);

    showToast('Request Sent', `Your request for ${seats} seat(s) was sent to ${targetRide.driverName}.`, 'success');
    return true;
  };

  const acceptBooking = (requestId: string) => {
    const req = bookings.find(b => b.id === requestId);
    if (!req) return;

    // Deduct seats
    setRides(prev => prev.map(r => {
      if (r.id === req.rideId) {
        return {
          ...r,
          availableSeats: Math.max(0, r.availableSeats - req.seatsBooked)
        };
      }
      return r;
    }));

    setBookings(prev => prev.map(b => b.id === requestId ? { ...b, status: 'approved' } : b));
    showToast('Passenger Approved', `${req.passengerName}'s seat is confirmed!`, 'success');
  };

  const rejectBooking = (requestId: string) => {
    const req = bookings.find(b => b.id === requestId);
    if (!req) return;
    setBookings(prev => prev.map(b => b.id === requestId ? { ...b, status: 'rejected' } : b));
    showToast('Request Declined', `Declined request from ${req.passengerName}.`, 'info');
  };

  const cancelBooking = (requestId: string) => {
    const req = bookings.find(b => b.id === requestId);
    if (!req) return;

    // Refund seat count if was approved
    if (req.status === 'approved') {
      setRides(prev => prev.map(r => {
        if (r.id === req.rideId) {
          return {
            ...r,
            availableSeats: Math.min(r.totalSeats, r.availableSeats + req.seatsBooked)
          };
        }
        return r;
      }));
    }

    setBookings(prev => prev.map(b => b.id === requestId ? { ...b, status: 'cancelled' } : b));
    showToast('Booking Cancelled', 'Your seat reservation has been cancelled.', 'info');
  };

  const publishRide = (newRideData: Omit<Ride, 'id' | 'driverId' | 'driverName' | 'driverAvatar' | 'driverCollege' | 'driverRating' | 'driverReviewsCount' | 'isDriverVerified' | 'compatibilityScore' | 'compatibilityReasons'>): string => {
    const newId = `ride-${Date.now()}`;
    const fullRide: Ride = {
      ...newRideData,
      id: newId,
      driverId: currentUser.id,
      driverName: currentUser.name,
      driverAvatar: currentUser.avatar,
      driverCollege: currentUser.college,
      driverRating: currentUser.rating,
      driverReviewsCount: currentUser.totalRatingsCount,
      isDriverVerified: currentUser.isDriverVerified,
      compatibilityScore: 98,
      compatibilityReasons: ['Your published ride', 'Optimized for campus peers']
    };

    setRides(prev => [fullRide, ...prev]);
    showToast('Ride Published', `Your journey to ${fullRide.destination} is live for students to join!`, 'success');
    return newId;
  };

  const cancelRide = (rideId: string) => {
    setRides(prev => prev.map(r => r.id === rideId ? { ...r, rideStatus: 'cancelled' } : r));
    // Cancel all bookings on this ride
    setBookings(prev => prev.map(b => b.rideId === rideId ? { ...b, status: 'cancelled' } : b));
    showToast('Ride Cancelled', 'The journey has been cancelled and passengers notified.', 'warning');
  };

  const completeRide = (rideId: string) => {
    setRides(prev => prev.map(r => r.id === rideId ? { ...r, rideStatus: 'completed' } : r));
    setCurrentUser(prev => ({
      ...prev,
      completedRidesAsDriver: prev.completedRidesAsDriver + 1
    }));
    showToast('Journey Completed', 'Awesome job safely driving fellow students!', 'success');
  };

  const updateCurrentUserProfile = (update: Partial<UserProfile>) => {
    setCurrentUser(prev => ({ ...prev, ...update }));
    showToast('Profile Updated', 'Your profile details have been saved.', 'success');
  };

  const addRecurringCommute = (commute: Omit<RecurringCommute, 'id' | 'userId' | 'matchedPeersCount'>) => {
    const newCommute: RecurringCommute = {
      ...commute,
      id: `rec-${Date.now()}`,
      userId: currentUser.id,
      matchedPeersCount: Math.floor(Math.random() * 8) + 4
    };
    setRecurringCommutes(prev => [newCommute, ...prev]);
    showToast('Commute Saved', `Recurring schedule for ${commute.title} is now active.`, 'success');
  };

  const toggleRecurringCommute = (id: string) => {
    setRecurringCommutes(prev => prev.map(c => c.id === id ? { ...c, isActive: !c.isActive } : c));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showToast('All Caught Up', 'Marked all notifications as read.', 'info');
  };

  const submitSafetyReport = (targetUserId: string, targetUserName: string, category: SafetyReport['category'], description: string) => {
    const report: SafetyReport = {
      id: `rep-${Date.now()}`,
      reportedByUserId: currentUser.id,
      reportedByName: currentUser.name,
      reportedUserId: targetUserId,
      reportedUserName: targetUserName,
      category,
      description,
      status: 'pending',
      reportedAt: 'Just now'
    };
    setReports(prev => [report, ...prev]);
    showToast('Report Submitted', 'Our safety & discipline desk will review this immediately.', 'warning');
  };

  const submitDriverVerification = (license: string, plate: string) => {
    setCurrentUser(prev => ({
      ...prev,
      driverVerificationStatus: 'pending',
      driverDocuments: {
        licenseNumber: license,
        vehicleRegNumber: plate,
        submittedAt: new Date().toISOString().split('T')[0]
      }
    }));
    showToast('Documents Uploaded', 'Driver verification submitted for admin review.', 'success');
  };

  const addReview = (toUserId: string, rating: number, comment: string, tag: 'Driver' | 'Passenger') => {
    const review: Review = {
      id: `rev-${Date.now()}`,
      rideId: 'ride-recent',
      fromUserId: currentUser.id,
      fromUserName: currentUser.name,
      fromUserAvatar: currentUser.avatar,
      toUserId,
      rating,
      comment,
      createdAt: 'Today',
      tag
    };
    setReviews(prev => [review, ...prev]);
    showToast('Review Submitted', 'Thank you for building campus trust!', 'success');
  };

  const resetDemoData = () => {
    setCurrentUser(INITIAL_CURRENT_USER);
    setRides(INITIAL_RIDES);
    setBookings(INITIAL_BOOKINGS);
    setRecurringCommutes(INITIAL_RECURRING);
    setReviews(INITIAL_REVIEWS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setReports(INITIAL_REPORTS);
    setActiveRole('student');
    localStorage.clear();
    showToast('Demo Reset', 'Reset all state back to clean initial demo data.', 'info');
  };

  return (
    <CampusContext.Provider value={{
      currentUser,
      activeRole,
      setActiveRole,
      rides,
      bookings,
      recurringCommutes,
      reviews,
      notifications,
      reports,
      toasts,
      showToast,
      removeToast,
      requestSeat,
      acceptBooking,
      rejectBooking,
      cancelBooking,
      publishRide,
      cancelRide,
      completeRide,
      updateCurrentUserProfile,
      addRecurringCommute,
      toggleRecurringCommute,
      markNotificationRead,
      markAllNotificationsRead,
      submitSafetyReport,
      submitDriverVerification,
      addReview,
      resetDemoData
    }}>
      {children}
      
      {/* Toast Notification Layer */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-xl border shadow-lg flex items-start justify-between gap-3 transition-all duration-300 animate-in slide-in-from-bottom-2 ${
              toast.type === 'success' ? 'bg-[#103629] text-white border-[#174B3A]' :
              toast.type === 'error' ? 'bg-[#C95D54] text-white border-red-700' :
              toast.type === 'warning' ? 'bg-[#D99A43] text-white border-amber-600' :
              'bg-[#202923] text-white border-neutral-700'
            }`}
          >
            <div>
              <p className="font-semibold text-sm">{toast.title}</p>
              <p className="text-xs opacity-90 mt-0.5 leading-relaxed">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-white/80 hover:text-white text-xs font-bold px-1"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </CampusContext.Provider>
  );
}

export function useCampus() {
  const context = useContext(CampusContext);
  if (!context) {
    throw new Error('useCampus must be used within a CampusProvider');
  }
  return context;
}
