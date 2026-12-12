"use client";

import React from 'react';
import Link from 'next/link';
import { useCampus } from '@/context/CampusContext';
import { Navigation } from '@/components/Navigation';
import { StudentSidebar } from '@/components/StudentSidebar';
import { 
  Car, 
  Search, 
  PlusCircle, 
  ArrowRight, 
  Calendar, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  Users, 
  Repeat, 
  Sparkles,
  CheckCircle,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

export default function DashboardPage() {
  const { currentUser, rides, bookings, recurringCommutes } = useCampus();

  // Active bookings as passenger
  const myUpcomingBookings = bookings.filter(b => b.passengerId === currentUser.id && b.status === 'approved');
  // Rides offered as driver
  const myOfferedRides = rides.filter(r => r.driverId === currentUser.id && r.rideStatus === 'scheduled');
  // Pending incoming requests to my rides
  const pendingRequestsToMe = bookings.filter(b => {
    const isRideMine = rides.some(r => r.id === b.rideId && r.driverId === currentUser.id);
    return isRideMine && b.status === 'pending';
  });

  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <StudentSidebar />

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 overflow-y-auto">
          
          {/* Greeting & Quick Action Callouts */}
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#174B3A]/10 text-[#174B3A] text-xs font-bold">
                <Sparkles className="w-3 h-3" />
                Semester Commute Active
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#103629]">
                Good afternoon, {currentUser.name.split(' ')[0]}
              </h1>
              <p className="text-sm text-[#737D75]">
                Where are you heading next from campus?
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/find-rides"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#174B3A] text-white text-xs font-bold hover:bg-[#103629] shadow-xs transition-all"
              >
                <Search className="w-4 h-4 text-[#D9E9A8]" />
                Find a Ride
              </Link>
              <Link
                href="/offer-ride"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#E6E9E2] text-[#202923] text-xs font-bold hover:bg-[#A8BDA9]/20 hover:border-[#A8BDA9] transition-all"
              >
                <PlusCircle className="w-4 h-4 text-[#174B3A]" />
                Offer a Ride
              </Link>
            </div>
          </div>

          {/* Contextual Metric Cards — Not identical oversized KPIs, but meaningful travel status */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-[#E6E9E2]">
              <p className="text-xs text-[#737D75] font-medium">Pending Requests</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-2xl font-extrabold text-[#103629] tabular-nums">{pendingRequestsToMe.length}</span>
                <span className="text-[10px] text-[#D99A43] font-semibold">Requires decision</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E6E9E2]">
              <p className="text-xs text-[#737D75] font-medium">Upcoming Journeys</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-2xl font-extrabold text-[#103629] tabular-nums">
                  {myUpcomingBookings.length + myOfferedRides.length}
                </span>
                <span className="text-[10px] text-[#38866B] font-semibold">Scheduled this week</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E6E9E2]">
              <p className="text-xs text-[#737D75] font-medium">Passenger Rating</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-2xl font-extrabold text-[#174B3A] tabular-nums">{currentUser.rating} ★</span>
                <span className="text-[10px] text-[#737D75]">38 reviews</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-[#E6E9E2]">
              <p className="text-xs text-[#737D75] font-medium">Campus Trust Tier</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-sm font-extrabold text-[#38866B]">Verified Driver</span>
                <span className="text-[10px] text-[#737D75]">Full Access</span>
              </div>
            </div>
          </div>

          {/* Asymmetric Two-Column Main Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Larger Section (8 cols): Journeys & Activity */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Upcoming Journeys (Passenger or Driver) */}
              <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E9E2]">
                  <h2 className="text-base font-extrabold text-[#103629]">Your Upcoming Travel</h2>
                  <Link href="/my-bookings" className="text-xs font-bold text-[#174B3A] hover:underline">
                    View All Bookings →
                  </Link>
                </div>

                {myUpcomingBookings.length === 0 && myOfferedRides.length === 0 ? (
                  <div className="text-center py-8 text-[#737D75] space-y-2">
                    <Car className="w-8 h-8 mx-auto text-neutral-300" />
                    <p className="text-xs">No journeys scheduled today.</p>
                    <Link href="/find-rides" className="text-xs font-bold text-[#174B3A] underline">
                      Discover rides departing this evening
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {/* Passenger Bookings */}
                    {myUpcomingBookings.map(b => {
                      const ride = rides.find(r => r.id === b.rideId);
                      return (
                        <div key={b.id} className="p-4 rounded-2xl border border-[#E6E9E2] bg-[#F7F7F2]/60 hover:border-[#A8BDA9] transition-all">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#38866B]/15 text-[#38866B] uppercase">
                              Confirmed Passenger
                            </span>
                            <span className="text-xs font-bold text-[#174B3A] tabular-nums">₹{b.fareCalculated}</span>
                          </div>

                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="text-sm font-bold text-[#202923] flex items-center gap-1.5">
                                <span>{b.pickupLocation}</span>
                                <span className="text-[#737D75]">→</span>
                                <span>{b.dropLocation}</span>
                              </p>
                              <div className="flex items-center gap-3 text-xs text-[#737D75] mt-1.5">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" />
                                  {ride?.departureTime || '5:00 PM'}
                                </span>
                                <span>•</span>
                                <span>Driver: {ride?.driverName || 'Arun P.'}</span>
                              </div>
                            </div>

                            <Link 
                              href={`/rides/${b.rideId}`} 
                              className="px-3 py-1.5 bg-white border border-[#E6E9E2] hover:border-[#174B3A] rounded-xl text-xs font-bold text-[#174B3A]"
                            >
                              Details
                            </Link>
                          </div>
                        </div>
                      );
                    })}

                    {/* Driver Rides */}
                    {myOfferedRides.map(r => (
                      <div key={r.id} className="p-4 rounded-2xl border border-[#174B3A]/20 bg-[#174B3A]/5 hover:border-[#174B3A] transition-all">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#174B3A] text-white uppercase">
                            Your Offered Ride
                          </span>
                          <span className="text-xs font-bold text-[#174B3A]">{r.availableSeats} of {r.totalSeats} seats open</span>
                        </div>

                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-sm font-bold text-[#202923] flex items-center gap-1.5">
                              <span>{r.source}</span>
                              <span className="text-[#737D75]">→</span>
                              <span>{r.destination}</span>
                            </p>
                            <p className="text-xs text-[#737D75] mt-1">
                              Departure {r.departureTime} • {r.vehicleModel} ({r.vehiclePlate})
                            </p>
                          </div>

                          <Link 
                            href={`/rides/${r.id}`} 
                            className="px-3 py-1.5 bg-[#174B3A] text-white rounded-xl text-xs font-bold hover:bg-[#103629]"
                          >
                            Manage
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Recommended Nearby Rides along your frequent route */}
              <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E9E2]">
                  <div>
                    <h2 className="text-base font-extrabold text-[#103629]">Recommended for Friday Evening</h2>
                    <p className="text-xs text-[#737D75]">Based on your weekly Coimbatore commute pattern</p>
                  </div>
                  <Link href="/find-rides" className="text-xs font-bold text-[#174B3A] hover:underline">
                    Explore Corridor →
                  </Link>
                </div>

                <div className="space-y-3">
                  {rides.filter(r => r.driverId !== currentUser.id).slice(0, 2).map(ride => (
                    <div key={ride.id} className="p-4 rounded-2xl border border-[#E6E9E2] hover:border-[#A8BDA9] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <img 
                          src={ride.driverAvatar} 
                          alt={ride.driverName} 
                          className="w-10 h-10 rounded-xl object-cover border border-[#E6E9E2]"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs text-[#202923]">{ride.driverName}</span>
                            <span className="px-1.5 py-0.5 rounded bg-[#38866B]/10 text-[#38866B] text-[10px] font-bold">
                              {ride.compatibilityScore}% Match
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-[#103629] mt-0.5">
                            {ride.source} → {ride.destination}
                          </p>
                          <p className="text-[11px] text-[#737D75] mt-0.5">
                            Departing {ride.departureTime} • {ride.vehicleModel}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-0 border-[#E6E9E2]">
                        <div className="text-right">
                          <p className="text-sm font-extrabold text-[#174B3A] tabular-nums">₹{ride.pricePerSeat}</p>
                          <p className="text-[10px] text-[#737D75]">{ride.availableSeats} seats left</p>
                        </div>
                        <Link
                          href={`/rides/${ride.id}`}
                          className="px-3 py-1.5 rounded-xl bg-[#174B3A] hover:bg-[#103629] text-white text-xs font-bold transition-colors"
                        >
                          Book Seat
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Smaller Section (4 cols): Quick actions, Recurring schedule, Travel stats */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Recurring Commute Summary */}
              <div className="bg-white rounded-3xl border border-[#E6E9E2] p-5 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-[#E6E9E2]">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#103629]">
                    <Repeat className="w-3.5 h-3.5 text-[#174B3A]" />
                    <span>Active Commute Plan</span>
                  </div>
                  <Link href="/recurring-commutes" className="text-[11px] font-bold text-[#174B3A]">
                    Edit
                  </Link>
                </div>

                {recurringCommutes[0] && (
                  <div className="p-3 bg-[#F7F7F2] rounded-xl border border-[#E6E9E2] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#174B3A] text-white">
                        {recurringCommutes[0].daysOfWeek.join(', ')}
                      </span>
                      <span className="text-[10px] text-[#38866B] font-semibold">
                        {recurringCommutes[0].matchedPeersCount} peers active
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#202923]">{recurringCommutes[0].title}</p>
                    <p className="text-[11px] text-[#737D75]">{recurringCommutes[0].preferredTime}</p>
                  </div>
                )}
              </div>

              {/* Personal Impact & Metrics */}
              <div className="bg-[#103629] text-white rounded-3xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#D9E9A8]">Your Campus Impact</span>
                  <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-white/80">Fall 2026</span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <p className="text-lg font-black text-[#D9E9A8] tabular-nums">43</p>
                    <p className="text-[10px] text-white/70">Trips Completed</p>
                  </div>
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <p className="text-lg font-black text-[#D9E9A8] tabular-nums">₹2,840</p>
                    <p className="text-[10px] text-white/70">Estimated Saved</p>
                  </div>
                </div>

                <p className="text-[11px] text-white/70 leading-relaxed pt-1">
                  By pooling rides on NH 83 corridor, you helped prevent ~62 kg of vehicular carbon emissions this semester.
                </p>
              </div>

              {/* Quick Actions Card */}
              <div className="bg-white rounded-3xl border border-[#E6E9E2] p-5 space-y-2.5">
                <p className="text-xs font-bold text-[#737D75] uppercase tracking-wider mb-2">Campus Shortcuts</p>
                <Link
                  href="/find-rides"
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#F7F7F2] text-xs font-semibold text-[#202923] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Search className="w-3.5 h-3.5 text-[#174B3A]" />
                    Search Weekend Trips
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#737D75]" />
                </Link>
                <Link
                  href="/profile"
                  className="flex items-center justify-between p-2.5 rounded-xl hover:bg-[#F7F7F2] text-xs font-semibold text-[#202923] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#38866B]" />
                    Vehicle & License Verification
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#737D75]" />
                </Link>
              </div>

            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
