"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useCampus } from '@/context/CampusContext';
import { Navigation } from '@/components/Navigation';
import { StudentSidebar } from '@/components/StudentSidebar';
import { Car, Clock, MapPin, Users, CheckCircle2, XCircle, AlertCircle, PlusCircle } from 'lucide-react';

export default function MyRidesPage() {
  const { currentUser, rides, bookings, cancelRide, completeRide } = useCampus();
  const [activeFilter, setActiveFilter] = useState<'all' | 'scheduled' | 'completed' | 'cancelled'>('all');

  const myRides = rides.filter(r => r.driverId === currentUser.id);

  const filteredRides = myRides.filter(r => {
    if (activeFilter === 'all') return true;
    return r.rideStatus === activeFilter;
  });

  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <StudentSidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#103629]">My Offered Rides</h1>
              <p className="text-xs text-[#737D75]">Journeys where you are driving and offering vacant vehicle seats.</p>
            </div>

            <Link
              href="/offer-ride"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#174B3A] text-white text-xs font-bold hover:bg-[#103629] transition-all shrink-0"
            >
              <PlusCircle className="w-4 h-4 text-[#D9E9A8]" />
              Offer New Ride
            </Link>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2">
            {[
              { id: 'all', label: 'All Trips' },
              { id: 'scheduled', label: 'Active & Upcoming' },
              { id: 'completed', label: 'Completed' },
              { id: 'cancelled', label: 'Cancelled' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeFilter === tab.id
                    ? 'bg-[#174B3A] text-white shadow-xs'
                    : 'bg-white text-[#737D75] border border-[#E6E9E2] hover:bg-[#F7F7F2]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Rides List */}
          <div className="space-y-4">
            {filteredRides.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#E6E9E2] p-12 text-center space-y-3">
                <Car className="w-10 h-10 text-neutral-300 mx-auto" />
                <h3 className="font-bold text-base text-[#103629]">No journeys found</h3>
                <p className="text-xs text-[#737D75]">You have not published any rides in this category.</p>
                <Link
                  href="/offer-ride"
                  className="inline-block px-4 py-2 bg-[#174B3A] text-white text-xs font-bold rounded-xl mt-2"
                >
                  Publish a Campus Commute
                </Link>
              </div>
            ) : (
              filteredRides.map(ride => {
                const rideBookings = bookings.filter(b => b.rideId === ride.id && b.status === 'approved');
                const pendingRequests = bookings.filter(b => b.rideId === ride.id && b.status === 'pending');

                return (
                  <div key={ride.id} className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#E6E9E2] gap-2">
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          ride.rideStatus === 'scheduled' ? 'bg-[#38866B]/15 text-[#38866B]' :
                          ride.rideStatus === 'completed' ? 'bg-neutral-100 text-[#737D75]' :
                          'bg-red-100 text-[#C95D54]'
                        }`}>
                          {ride.rideStatus}
                        </span>
                        <span className="text-xs font-bold text-[#737D75]">{ride.date}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-[#174B3A]">
                          {ride.availableSeats} of {ride.totalSeats} seats remaining
                        </span>
                        <span className="text-sm font-black text-[#103629] tabular-nums">
                          ₹{ride.pricePerSeat} / seat
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-extrabold text-[#202923] flex items-center gap-1.5">
                          <span>{ride.source}</span>
                          <span className="text-[#737D75]">→</span>
                          <span>{ride.destination}</span>
                        </p>
                        <p className="text-xs text-[#737D75] mt-1">
                          Departure: <span className="font-semibold text-[#202923]">{ride.departureTime}</span> ({ride.estimatedDuration})
                        </p>
                        <p className="text-[11px] text-[#737D75] mt-0.5">
                          Vehicle: {ride.vehicleModel} ({ride.vehiclePlate})
                        </p>
                      </div>

                      {/* Confirmed Passengers Mini Summary */}
                      <div className="bg-[#F7F7F2] p-3 rounded-2xl border border-[#E6E9E2] text-xs">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-[#103629]">Confirmed Passengers ({rideBookings.length})</span>
                          {pendingRequests.length > 0 && (
                            <Link href="/requests" className="text-[10px] font-bold text-[#D99A43] underline">
                              {pendingRequests.length} Pending Approval
                            </Link>
                          )}
                        </div>
                        {rideBookings.length === 0 ? (
                          <p className="text-[11px] text-[#737D75]">No confirmed passengers yet.</p>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {rideBookings.map(b => (
                              <div key={b.id} className="flex items-center gap-1.5 bg-white px-2 py-1 rounded-lg border border-[#E6E9E2] text-[11px]">
                                <img src={b.passengerAvatar} className="w-4 h-4 rounded-full" alt="" />
                                <span className="font-semibold">{b.passengerName.split(' ')[0]}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions bar */}
                    <div className="pt-3 border-t border-[#E6E9E2] flex items-center justify-between text-xs">
                      <Link href={`/rides/${ride.id}`} className="font-bold text-[#174B3A] hover:underline">
                        View Trip Public Listing →
                      </Link>

                      {ride.rideStatus === 'scheduled' && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => completeRide(ride.id)}
                            className="px-3 py-1.5 bg-[#38866B] text-white rounded-xl font-bold hover:bg-[#103629]"
                          >
                            Mark Completed
                          </button>
                          <button
                            onClick={() => cancelRide(ride.id)}
                            className="px-3 py-1.5 bg-white border border-red-200 text-[#C95D54] rounded-xl font-bold hover:bg-red-50"
                          >
                            Cancel Ride
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

        </main>
      </div>
    </div>
  );
}
