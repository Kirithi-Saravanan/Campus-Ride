export type UserRole = 'student' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  college: string;
  department: string;
  batchYear: string;
  avatar: string;
  isStudentVerified: boolean;
  isDriverVerified: boolean;
  driverVerificationStatus: 'unapplied' | 'pending' | 'approved' | 'rejected';
  driverDocuments?: {
    licenseNumber?: string;
    vehicleRegNumber?: string;
    idCardUrl?: string;
    submittedAt?: string;
  };
  vehicle?: {
    make: string;
    model: string;
    color: string;
    plateNumber: string;
    type: 'Sedan' | 'Hatchback' | 'SUV' | 'Electric EV' | 'Motorbike';
    capacity: number;
  };
  rating: number;
  totalRatingsCount: number;
  completedRidesAsPassenger: number;
  completedRidesAsDriver: number;
  memberSince: string;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  preferences: {
    quietRide: boolean;
    musicAllowed: boolean;
    acPreferred: boolean;
    luggageSpace: 'Small' | 'Medium' | 'Large';
  };
}

export interface StopPoint {
  id: string;
  name: string;
  estimatedTime: string;
  pickupCount?: number;
}

export interface Ride {
  id: string;
  driverId: string;
  driverName: string;
  driverAvatar: string;
  driverCollege: string;
  driverRating: number;
  driverReviewsCount: number;
  isDriverVerified: boolean;
  source: string;
  sourceLandmark: string;
  destination: string;
  destinationLandmark: string;
  intermediateStops: StopPoint[];
  date: string; // YYYY-MM-DD
  departureTime: string; // HH:MM AM/PM
  estimatedDuration: string; // e.g. "45 mins"
  estimatedDetour: string; // e.g. "+5 mins detour"
  compatibilityScore: number; // e.g. 96
  compatibilityReasons: string[];
  totalSeats: number;
  availableSeats: number;
  pricePerSeat: number; // in INR
  vehicleType: 'Sedan' | 'Hatchback' | 'SUV' | 'Electric EV' | 'Motorbike';
  vehicleModel: string;
  vehiclePlate: string;
  rideStatus: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  notes: string;
  recurringSchedule?: string; // e.g. "Every Mon & Wed"
  femaleOnly?: boolean;
}

export type BookingStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';

export interface BookingRequest {
  id: string;
  rideId: string;
  passengerId: string;
  passengerName: string;
  passengerAvatar: string;
  passengerCollege: string;
  passengerRating: number;
  isPassengerVerified: boolean;
  seatsBooked: number;
  pickupLocation: string;
  dropLocation: string;
  status: BookingStatus;
  requestedAt: string;
  fareCalculated: number;
  messageToDriver?: string;
}

export interface RecurringCommute {
  id: string;
  userId: string;
  title: string;
  source: string;
  destination: string;
  daysOfWeek: string[]; // ['Monday', 'Wednesday', 'Friday']
  preferredTime: string;
  roleType: 'driver' | 'passenger';
  isActive: boolean;
  matchedPeersCount: number;
}

export interface Review {
  id: string;
  rideId: string;
  fromUserId: string;
  fromUserName: string;
  fromUserAvatar: string;
  toUserId: string;
  rating: number;
  comment: string;
  createdAt: string;
  tag: 'Driver' | 'Passenger';
}

export interface NotificationItem {
  id: string;
  type: 
    | 'booking_request' 
    | 'booking_approved' 
    | 'booking_rejected' 
    | 'ride_cancelled' 
    | 'route_match' 
    | 'commute_reminder' 
    | 'verification_update';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  relatedRideId?: string;
  relatedRequestId?: string;
}

export interface SafetyReport {
  id: string;
  reportedByUserId: string;
  reportedByName: string;
  reportedUserId: string;
  reportedUserName: string;
  category: 'Unsafe Driving' | 'Inappropriate Conduct' | 'No-Show' | 'Fare Dispute' | 'Other';
  description: string;
  status: 'pending' | 'investigating' | 'resolved' | 'dismissed';
  reportedAt: string;
  actionTaken?: string;
}
