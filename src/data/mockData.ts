import { UserProfile, Ride, BookingRequest, RecurringCommute, Review, NotificationItem, SafetyReport } from '@/types';

export const INITIAL_CURRENT_USER: UserProfile = {
  id: 'usr_me',
  name: 'Kavin Raj',
  email: 'kavin.r@sece.ac.in',
  phone: '+91 98421 88412',
  college: 'Sri Eshwar College of Engineering',
  department: 'Computer Science & Engineering',
  batchYear: '2026',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
  isStudentVerified: true,
  isDriverVerified: true,
  driverVerificationStatus: 'approved',
  driverDocuments: {
    licenseNumber: 'TN38 20220019284',
    vehicleRegNumber: 'TN 38 CS 4410',
    idCardUrl: '/docs/sece_id_kavin.png',
    submittedAt: '2026-08-14'
  },
  vehicle: {
    make: 'Hyundai',
    model: 'i20 Asta IVT',
    color: 'Titan Grey',
    plateNumber: 'TN 38 CS 4410',
    type: 'Hatchback',
    capacity: 4
  },
  rating: 4.92,
  totalRatingsCount: 38,
  completedRidesAsPassenger: 24,
  completedRidesAsDriver: 19,
  memberSince: 'September 2024',
  emergencyContact: {
    name: 'Sundar Raj (Father)',
    relationship: 'Parent',
    phone: '+91 94432 10928'
  },
  preferences: {
    quietRide: false,
    musicAllowed: true,
    acPreferred: true,
    luggageSpace: 'Medium'
  }
};

export const INITIAL_RIDES: Ride[] = [
  {
    id: 'ride-101',
    driverId: 'usr_arun',
    driverName: 'Arun Prasath',
    driverAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
    driverCollege: 'Sri Eshwar College of Engineering',
    driverRating: 4.95,
    driverReviewsCount: 42,
    isDriverVerified: true,
    source: 'Sri Eshwar College Campus',
    sourceLandmark: 'Main Gate Archway, Vadasithur',
    destination: 'Gandhipuram Bus Stand',
    destinationLandmark: 'Opposite Cross Cut Signal, Coimbatore',
    intermediateStops: [
      { id: 's1', name: 'Kinathukadavu Toll Plaza', estimatedTime: '5:15 PM', pickupCount: 1 },
      { id: 's2', name: 'Malumichampatti Junction', estimatedTime: '5:30 PM', pickupCount: 1 },
      { id: 's3', name: 'Sundarapuram Signal', estimatedTime: '5:42 PM', pickupCount: 0 }
    ],
    date: '2026-11-28',
    departureTime: '5:00 PM',
    estimatedDuration: '55 mins',
    estimatedDetour: '+4 mins detour',
    compatibilityScore: 97,
    compatibilityReasons: [
      'Matches your exact Friday evening commute',
      'Doorway pickup at Main Gate Archway',
      'Driver has 100% on-time record across 42 trips'
    ],
    totalSeats: 3,
    availableSeats: 2,
    pricePerSeat: 75,
    vehicleType: 'Sedan',
    vehicleModel: 'Honda City V',
    vehiclePlate: 'TN 38 BR 1920',
    rideStatus: 'scheduled',
    notes: 'Heading home for the weekend. Plenty of boot space for backpacks. AC on!',
    recurringSchedule: 'Every Friday'
  },
  {
    id: 'ride-102',
    driverId: 'usr_me',
    driverName: 'Kavin Raj',
    driverAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    driverCollege: 'Sri Eshwar College of Engineering',
    driverRating: 4.92,
    driverReviewsCount: 38,
    isDriverVerified: true,
    source: 'Sri Eshwar College Campus',
    sourceLandmark: 'Mechanical Block Parking Lot',
    destination: 'Coimbatore Railway Station',
    destinationLandmark: 'Main Junction Gate 2',
    intermediateStops: [
      { id: 's10', name: 'Othakkalmandapam', estimatedTime: '5:35 PM' },
      { id: 's11', name: 'Ukkadam Bus Stand', estimatedTime: '6:00 PM' }
    ],
    date: '2026-11-28',
    departureTime: '5:15 PM',
    estimatedDuration: '60 mins',
    estimatedDetour: 'Direct Route',
    compatibilityScore: 99,
    compatibilityReasons: ['Your own active ride offering'],
    totalSeats: 3,
    availableSeats: 1,
    pricePerSeat: 80,
    vehicleType: 'Hatchback',
    vehicleModel: 'Hyundai i20 Asta',
    vehiclePlate: 'TN 38 CS 4410',
    rideStatus: 'scheduled',
    notes: 'Heading to catch the 6:45 PM train. Punctual departure is mandatory!'
  },
  {
    id: 'ride-103',
    driverId: 'usr_divya',
    driverName: 'Divya Dharshini',
    driverAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    driverCollege: 'Sri Eshwar College of Engineering',
    driverRating: 4.88,
    driverReviewsCount: 29,
    isDriverVerified: true,
    source: 'Sri Eshwar College Campus',
    sourceLandmark: 'Girls Hostel Portico',
    destination: 'Pollachi Bus Stand',
    destinationLandmark: 'New Scheme Road Drop',
    intermediateStops: [
      { id: 's20', name: 'Kovilpalayam Bus Stop', estimatedTime: '4:45 PM' }
    ],
    date: '2026-11-28',
    departureTime: '4:30 PM',
    estimatedDuration: '30 mins',
    estimatedDetour: '+2 mins detour',
    compatibilityScore: 91,
    compatibilityReasons: [
      'Female-friendly verified ride',
      'Zero deviation on NH 83 corridor',
      'Smooth drive rating 5.0'
    ],
    totalSeats: 2,
    availableSeats: 2,
    pricePerSeat: 45,
    vehicleType: 'Electric EV',
    vehicleModel: 'Tata Nexon EV Max',
    vehiclePlate: 'TN 41 EV 8021',
    rideStatus: 'scheduled',
    notes: 'Eco-friendly silent ride to Pollachi. Music playlist requests welcome.',
    femaleOnly: true
  },
  {
    id: 'ride-104',
    driverId: 'usr_siddharth',
    driverName: 'Siddharth M.',
    driverAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    driverCollege: 'Sri Eshwar College of Engineering',
    driverRating: 4.79,
    driverReviewsCount: 18,
    isDriverVerified: true,
    source: 'Kinathukadavu Bus Terminal',
    sourceLandmark: 'Old Town Clock Tower',
    destination: 'Sri Eshwar College Campus',
    destinationLandmark: 'Campus Library Entrance',
    intermediateStops: [],
    date: '2026-11-29',
    departureTime: '8:15 AM',
    estimatedDuration: '20 mins',
    estimatedDetour: 'Express Direct',
    compatibilityScore: 89,
    compatibilityReasons: [
      'Morning lecture arrival guaranteed by 8:40 AM',
      'Very affordable daily college commute'
    ],
    totalSeats: 1,
    availableSeats: 1,
    pricePerSeat: 30,
    vehicleType: 'Motorbike',
    vehicleModel: 'Royal Enfield Hunter 350',
    vehiclePlate: 'TN 38 DU 5612',
    rideStatus: 'scheduled',
    notes: 'Spare sanitized helmet available. Daily morning commute.'
  },
  {
    id: 'ride-105',
    driverId: 'usr_harish',
    driverName: 'Harish V.',
    driverAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    driverCollege: 'Sri Eshwar College of Engineering',
    driverRating: 4.90,
    driverReviewsCount: 31,
    isDriverVerified: true,
    source: 'Gandhipuram Bus Stand',
    sourceLandmark: 'Hotel Anandhaas Corner',
    destination: 'Sri Eshwar College Campus',
    destinationLandmark: 'Main Campus Roundabout',
    intermediateStops: [
      { id: 's30', name: 'Lakshmi Mills', estimatedTime: '8:05 AM' },
      { id: 's31', name: 'Eachanari Temple', estimatedTime: '8:25 AM' },
      { id: 's32', name: 'Kinathukadavu Bypass', estimatedTime: '8:40 AM' }
    ],
    date: '2026-11-29',
    departureTime: '7:50 AM',
    estimatedDuration: '65 mins',
    estimatedDetour: '+3 mins',
    compatibilityScore: 94,
    compatibilityReasons: [
      'Covers major Coimbatore pickup arteries',
      'Spacious SUV seating with climate control'
    ],
    totalSeats: 4,
    availableSeats: 3,
    pricePerSeat: 85,
    vehicleType: 'SUV',
    vehicleModel: 'Mahindra XUV700 AX7',
    vehiclePlate: 'TN 37 CY 9001',
    rideStatus: 'scheduled',
    notes: 'Spacious 7-seater with rear AC vents. Comfortable morning ride.'
  }
];

export const INITIAL_BOOKINGS: BookingRequest[] = [
  {
    id: 'req-301',
    rideId: 'ride-102',
    passengerId: 'usr_rohit',
    passengerName: 'Rohit Balaji',
    passengerAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
    passengerCollege: 'Sri Eshwar College of Engineering',
    passengerRating: 4.86,
    isPassengerVerified: true,
    seatsBooked: 1,
    pickupLocation: 'Mechanical Block Parking Lot',
    dropLocation: 'Coimbatore Railway Station',
    status: 'approved',
    requestedAt: '2026-11-27 14:30',
    fareCalculated: 80,
    messageToDriver: 'Hey Kavin! Heading to Chennai via Cheran Express. Would love to join.'
  },
  {
    id: 'req-302',
    rideId: 'ride-102',
    passengerId: 'usr_meera',
    passengerName: 'Meera Nandakumar',
    passengerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    passengerCollege: 'Sri Eshwar College of Engineering',
    passengerRating: 4.95,
    isPassengerVerified: true,
    seatsBooked: 1,
    pickupLocation: 'Mechanical Block Parking Lot',
    dropLocation: 'Ukkadam Bus Stand',
    status: 'pending',
    requestedAt: '2026-11-28 09:15',
    fareCalculated: 80,
    messageToDriver: 'Hi Kavin! Can you drop me near Ukkadam bypass signal? Only a backpack.'
  },
  {
    id: 'req-303',
    rideId: 'ride-101',
    passengerId: 'usr_me',
    passengerName: 'Kavin Raj',
    passengerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    passengerCollege: 'Sri Eshwar College of Engineering',
    passengerRating: 4.92,
    isPassengerVerified: true,
    seatsBooked: 1,
    pickupLocation: 'Sri Eshwar College Campus',
    dropLocation: 'Sundarapuram Signal',
    status: 'approved',
    requestedAt: '2026-11-26 18:20',
    fareCalculated: 75,
    messageToDriver: 'Can join you at Sundarapuram drop point Arun!'
  }
];

export const INITIAL_RECURRING: RecurringCommute[] = [
  {
    id: 'rec-1',
    userId: 'usr_me',
    title: 'Weekend Homecoming',
    source: 'Sri Eshwar College Campus',
    destination: 'Gandhipuram / Coimbatore City',
    daysOfWeek: ['Friday'],
    preferredTime: '5:00 PM - 5:30 PM',
    roleType: 'driver',
    isActive: true,
    matchedPeersCount: 14
  },
  {
    id: 'rec-2',
    userId: 'usr_me',
    title: 'Monday Campus Return',
    source: 'Coimbatore Railway Station',
    destination: 'Sri Eshwar College Campus',
    daysOfWeek: ['Monday'],
    preferredTime: '7:45 AM - 8:15 AM',
    roleType: 'passenger',
    isActive: true,
    matchedPeersCount: 9
  },
  {
    id: 'rec-3',
    userId: 'usr_me',
    title: 'Midweek Pollachi Visit',
    source: 'Sri Eshwar College Campus',
    destination: 'Pollachi Bus Stand',
    daysOfWeek: ['Wednesday'],
    preferredTime: '4:30 PM',
    roleType: 'passenger',
    isActive: false,
    matchedPeersCount: 6
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    rideId: 'ride-090',
    fromUserId: 'usr_sneha',
    fromUserName: 'Sneha Venkatesh',
    fromUserAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    toUserId: 'usr_me',
    rating: 5,
    comment: 'Super punctual and calm driving. The car was spotless and comfortable throughout the drive to Gandhipuram.',
    createdAt: '2026-11-21',
    tag: 'Driver'
  },
  {
    id: 'rev-2',
    rideId: 'ride-082',
    fromUserId: 'usr_vijay',
    fromUserName: 'Vijay Anand',
    fromUserAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    toUserId: 'usr_me',
    rating: 5,
    comment: 'Great conversation about our tech symposium! Shared the exact fuel cost split fairly. Will definitely ride again.',
    createdAt: '2026-11-15',
    tag: 'Driver'
  },
  {
    id: 'rev-3',
    rideId: 'ride-075',
    fromUserId: 'usr_arun',
    fromUserName: 'Arun Prasath',
    fromUserAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
    toUserId: 'usr_me',
    rating: 5,
    comment: 'Pleasant co-passenger, was ready right at the gate at the scheduled pickup time.',
    createdAt: '2026-11-08',
    tag: 'Passenger'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    type: 'booking_request',
    title: 'New Booking Request',
    message: 'Meera Nandakumar requested 1 seat for your ride to Coimbatore Railway Station.',
    timestamp: '25 mins ago',
    read: false,
    relatedRideId: 'ride-102',
    relatedRequestId: 'req-302'
  },
  {
    id: 'notif-2',
    type: 'booking_approved',
    title: 'Ride Request Accepted',
    message: 'Arun Prasath accepted your booking to Gandhipuram for Friday 5:00 PM.',
    timestamp: '2 hours ago',
    read: false,
    relatedRideId: 'ride-101'
  },
  {
    id: 'notif-3',
    type: 'route_match',
    title: 'Intelligent Commute Match',
    message: '4 students are travelling from Kinathukadavu to Campus this Monday around 8:00 AM.',
    timestamp: '1 day ago',
    read: true
  },
  {
    id: 'notif-4',
    type: 'verification_update',
    title: 'Driver Verification Complete',
    message: 'Your college driver profile and vehicle documents have been verified by Campus Security.',
    timestamp: '2 days ago',
    read: true
  }
];

export const INITIAL_REPORTS: SafetyReport[] = [
  {
    id: 'rep-01',
    reportedByUserId: 'usr_keerthi',
    reportedByName: 'Keerthi S.',
    reportedUserId: 'usr_rashid',
    reportedUserName: 'Rashid K.',
    category: 'Unsafe Driving',
    description: 'Driver was repeatedly checking phone while driving along the Kinathukadavu bypass highway.',
    status: 'investigating',
    reportedAt: '2026-11-26 19:40',
    actionTaken: 'Driver notified and issued formal caution pending admin review.'
  },
  {
    id: 'rep-02',
    reportedByUserId: 'usr_prakash',
    reportedByName: 'Prakash R.',
    reportedUserId: 'usr_dinesh',
    reportedUserName: 'Dinesh Kumar',
    category: 'No-Show',
    description: 'Driver cancelled 5 minutes before scheduled departure after confirming my seat.',
    status: 'resolved',
    reportedAt: '2026-11-24 16:15',
    actionTaken: 'Cancellation strike recorded on driver profile.'
  }
];

export const CAMPUS_LOCATIONS = [
  'Sri Eshwar College Campus',
  'Kinathukadavu Bus Terminal',
  'Kinathukadavu Toll Plaza',
  'Malumichampatti Junction',
  'Eachanari Temple Arch',
  'Sundarapuram Signal',
  'Ukkadam Bus Stand',
  'Coimbatore Railway Station',
  'Gandhipuram Bus Stand',
  'Pollachi Bus Stand',
  'Vadasithur Junction',
  'Peelamedu Airport Road'
];
