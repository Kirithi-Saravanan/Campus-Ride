"use client";

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCampus } from '@/context/CampusContext';
import { Navigation } from '@/components/Navigation';
import { StudentSidebar } from '@/components/StudentSidebar';
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Car, 
  ShieldCheck, 
  Sparkles, 
  Users, 
  Calendar, 
  CheckCircle2, 
  AlertCircle,
  Share2,
  Flag,
  RotateCcw
} from 'lucide-react';

export default function RideDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const rideId = params?.id as string;
  const { rides, bookings, currentUser, requestSeat, cancelRide, completeRide, showToast } = useCampus();

  const [requestedSeats, setRequestedSeats] = useState(1);
  const [pickupPoint, setPickupPoint] = useState('');
  const [customMsg, setCustomMsg] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const ride = rides.find(r => r.id === rideId) || rides[0];
  const isDriverMe = ride.driverId === currentUser.id;

  // Check if I already have a booking for this ride
  const existingBooking = bookings.find(b => b.rideId === ride.id && b.passengerId === currentUser.id && b.status !== 'cancelled');

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = requestSeat(
      ride.id,
      requestedSeats,
      pickupPoint || ride.sourceLandmark,
      ride.destination,
      customMsg
    );
    if (success) {
      setBookingSuccess(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <StudentSidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          {/* Back link */}
          <div className="flex items-center justify-between">
            <Link
              href="/find-rides"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174B3A] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Ride Results
            </Link>

            <button
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href);
                showToast('Link Copied', 'Campus ride link copied to clipboard.', 'info');
              }}
              className="inline-flex items-center gap-1 text-xs text-[#737D75] hover:text-[#174B3A]"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share Trip Link
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Main Journey Overview (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              
              <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 sm:p-8 shadow-xs space-y-6">
                
                {/* Header Badge & Title */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#E6E9E2]">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#174B3A] text-white text-[10px] font-bold">
                        {ride.vehicleType}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#38866B]/15 text-[#38866B] text-[10px] font-bold">
                        {ride.compatibilityScore}% Route Match
                      </span>
                      {ride.femaleOnly && (
                        <span className="px-2.5 py-0.5 rounded-full bg-pink-100 text-pink-700 text-[10px] font-bold">
                          Female Only
                        </span>
                      )}
                    </div>
                    <h1 className="text-xl sm:text-2xl font-extrabold text-[#103629]">
                      {ride.source} → {ride.destination}
                    </h1>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-black text-[#174B3A] tabular-nums">₹{ride.pricePerSeat}</p>
                    <p className="text-[11px] text-[#737D75]">Per passenger seat</p>
                  </div>
                </div>

                {/* Route Visualization */}
                <div className="bg-[#FAFBF9] rounded-2xl p-5 border border-[#E6E9E2] space-y-4">
                  <p className="text-xs font-bold text-[#103629] uppercase tracking-wider">Itinerary & Boarding Stops</p>
                  
                  <div className="space-y-4 relative">
                    {/* Origin */}
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#174B3A] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                        A
                      </div>
                      <div>
                        <p className="text-xs font-extrabold text-[#202923]">{ride.source}</p>
                        <p className="text-[11px] text-[#737D75]">{ride.sourceLandmark}</p>
                        <span className="text-[10px] text-[#38866B] font-semibold">Departure at {ride.departureTime}</span>
                      </div>
                    </div>

                    {/* Intermediate Stops */}
                    {ride.intermediateStops.map((stop, idx) => (
                      <div key={stop.id} className="flex items-start gap-3 pl-1">
                        <div className="w-4 h-4 rounded-full bg-[#D99A43] flex items-center justify-center text-[9px] text-white font-bold shrink-0 mt-0.5">
                          •
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#202923]">{stop.name}</p>
                          <p className="text-[10px] text-[#737D75]">Estimated Waypoint: {stop.estimatedTime}</p>
                        </div>
                      </div>
                    ))}

                    {/* Destination */}
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#C95D54] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                        B
                      </div>
                      <div>
                        <p className="text-xs font-extrabold text-[#202923]">{ride.destination}</p>
                        <p className="text-[11px] text-[#737D75]">{ride.destinationLandmark}</p>
                        <span className="text-[10px] text-[#737D75]">Estimated duration: {ride.estimatedDuration}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Driver Profile Card */}
                <div className="p-5 bg-white rounded-2xl border border-[#E6E9E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={ride.driverAvatar}
                      alt={ride.driverName}
                      className="w-14 h-14 rounded-2xl object-cover border border-[#E6E9E2]"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-extrabold text-[#202923]">{ride.driverName}</p>
                        <ShieldCheck className="w-4 h-4 text-[#38866B]" />
                      </div>
                      <p className="text-xs text-[#737D75]">{ride.driverCollege}</p>
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#103629] mt-1">
                        <span>{ride.driverRating} ★</span>
                        <span>•</span>
                        <span>{ride.driverReviewsCount} campus trips driven</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right sm:border-l sm:border-[#E6E9E2] sm:pl-5">
                    <p className="text-xs font-bold text-[#737D75] uppercase tracking-wider">Vehicle Model</p>
                    <p className="text-xs font-bold text-[#202923] mt-0.5">{ride.vehicleModel}</p>
                    <p className="text-[11px] text-[#737D75]">Plate: {ride.vehiclePlate}</p>
                  </div>
                </div>

                {/* Driver Notes */}
                <div className="space-y-2">
                  <p className="text-xs font-bold text-[#103629] uppercase tracking-wider">Driver Note to Passengers</p>
                  <p className="text-xs text-[#737D75] leading-relaxed bg-[#F7F7F2] p-4 rounded-xl border border-[#E6E9E2] italic">
                    "{ride.notes}"
                  </p>
                </div>

                {/* Driver Controls if this is my offered ride */}
                {isDriverMe && (
                  <div className="p-4 bg-[#174B3A]/5 rounded-2xl border border-[#174B3A]/20 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-[#174B3A]">You are the driver of this ride</p>
                      <p className="text-[11px] text-[#737D75]">Manage seat availability or update completion status.</p>
                    </div>

                    <div className="flex items-center gap-2">
                      {ride.rideStatus === 'scheduled' && (
                        <>
                          <button
                            onClick={() => completeRide(ride.id)}
                            className="px-3 py-1.5 bg-[#38866B] text-white rounded-lg text-xs font-bold hover:bg-[#103629]"
                          >
                            Mark Completed
                          </button>
                          <button
                            onClick={() => cancelRide(ride.id)}
                            className="px-3 py-1.5 bg-[#C95D54] text-white rounded-lg text-xs font-bold hover:bg-red-700"
                          >
                            Cancel Journey
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}

              </div>

            </div>

            {/* Right Booking Action Panel (4 cols) */}
            <div className="lg:col-span-4 sticky top-[80px]">
              <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-sm space-y-5">
                <div className="pb-3 border-b border-[#E6E9E2] flex items-center justify-between">
                  <h3 className="font-extrabold text-sm text-[#103629]">Book Seat</h3>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    ride.availableSeats > 0 ? 'bg-[#38866B]/15 text-[#38866B]' : 'bg-red-100 text-red-600'
                  }`}>
                    {ride.availableSeats > 0 ? `${ride.availableSeats} seats open` : 'Ride Full'}
                  </span>
                </div>

                {isDriverMe ? (
                  <div className="p-4 bg-[#F7F7F2] rounded-xl text-center space-y-2">
                    <p className="text-xs font-bold text-[#202923]">Your Driver Listing</p>
                    <p className="text-[11px] text-[#737D75]">
                      Review incoming passenger requests in your Booking Requests portal.
                    </p>
                    <Link
                      href="/requests"
                      className="inline-block mt-2 px-4 py-2 bg-[#174B3A] text-white text-xs font-bold rounded-xl"
                    >
                      View Requests
                    </Link>
                  </div>
                ) : existingBooking ? (
                  <div className="p-4 bg-[#38866B]/10 rounded-2xl border border-[#38866B]/20 text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-[#38866B] mx-auto" />
                    <p className="text-xs font-bold text-[#103629]">
                      Booking Status: {existingBooking.status.toUpperCase()}
                    </p>
                    <p className="text-[11px] text-[#737D75]">
                      {existingBooking.status === 'approved' 
                        ? 'Your seat is confirmed! Be at the pickup point 5 mins before departure.'
                        : 'Driver has been notified and will confirm shortly.'}
                    </p>
                    <Link
                      href="/my-bookings"
                      className="inline-block px-4 py-2 bg-[#174B3A] text-white text-xs font-bold rounded-xl mt-1"
                    >
                      Manage in My Bookings
                    </Link>
                  </div>
                ) : ride.availableSeats === 0 ? (
                  <div className="p-4 bg-[#F7F7F2] rounded-xl text-center space-y-2">
                    <AlertCircle className="w-6 h-6 text-[#C95D54] mx-auto" />
                    <p className="text-xs font-bold text-[#C95D54]">All seats occupied</p>
                    <p className="text-[11px] text-[#737D75]">Search alternative rides on this corridor.</p>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                        Select Seats
                      </label>
                      <select
                        value={requestedSeats}
                        onChange={(e) => setRequestedSeats(Number(e.target.value))}
                        className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-[#E6E9E2] bg-[#F7F7F2] outline-none"
                      >
                        {Array.from({ length: ride.availableSeats }, (_, i) => i + 1).map(num => (
                          <option key={num} value={num}>
                            {num} Seat ({num * ride.pricePerSeat} INR)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                        Preferred Pickup Point
                      </label>
                      <input
                        type="text"
                        value={pickupPoint}
                        onChange={(e) => setPickupPoint(e.target.value)}
                        placeholder={ride.sourceLandmark}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-[#E6E9E2] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                        Note to Driver
                      </label>
                      <textarea
                        rows={2}
                        value={customMsg}
                        onChange={(e) => setCustomMsg(e.target.value)}
                        placeholder="e.g. Carrying 1 small sports backpack"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-[#E6E9E2] outline-none"
                      ></textarea>
                    </div>

                    <div className="p-3 bg-[#F7F7F2] rounded-xl text-xs space-y-1">
                      <div className="flex justify-between font-medium text-[#737D75]">
                        <span>Seat Fare ({requestedSeats}x)</span>
                        <span>₹{ride.pricePerSeat * requestedSeats}</span>
                      </div>
                      <div className="flex justify-between font-bold text-[#103629] pt-1 border-t border-[#E6E9E2]">
                        <span>Total Payable at Drop</span>
                        <span>₹{ride.pricePerSeat * requestedSeats}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-[#174B3A] hover:bg-[#103629] text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5"
                    >
                      <span>Request to Join Ride</span>
                    </button>
                  </form>
                )}

                <div className="pt-2 text-center">
                  <span className="text-[10px] text-[#737D75] flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#38866B]" />
                    Protected by Campus Mutual Code of Conduct
                  </span>
                </div>
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
