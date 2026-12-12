"use client";

import React from 'react';
import { useCampus } from '@/context/CampusContext';
import { Navigation } from '@/components/Navigation';
import { StudentSidebar } from '@/components/StudentSidebar';
import { Inbox, CheckCircle2, XCircle, ShieldCheck, Clock, MapPin, UserCheck, Star } from 'lucide-react';

export default function RequestsPage() {
  const { currentUser, rides, bookings, acceptBooking, rejectBooking } = useCampus();

  // Find booking requests sent for my offered rides
  const myOfferedRideIds = rides.filter(r => r.driverId === currentUser.id).map(r => r.id);
  const incomingRequests = bookings.filter(b => myOfferedRideIds.includes(b.rideId));

  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <StudentSidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#103629]">Passenger Requests</h1>
              <p className="text-xs text-[#737D75]">Review peer requests to join your offered vehicle routes.</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-[#174B3A] text-white text-xs font-bold rounded-full">
                {incomingRequests.filter(r => r.status === 'pending').length} Pending Requests
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {incomingRequests.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#E6E9E2] p-12 text-center space-y-3">
                <Inbox className="w-10 h-10 text-neutral-300 mx-auto" />
                <h3 className="font-bold text-base text-[#103629]">No incoming requests</h3>
                <p className="text-xs text-[#737D75]">When students find your journey on the corridor map, their seat requests will appear here.</p>
              </div>
            ) : (
              incomingRequests.map(req => {
                const ride = rides.find(r => r.id === req.rideId);

                return (
                  <div
                    key={req.id}
                    className={`bg-white rounded-3xl border p-6 shadow-xs transition-all space-y-4 ${
                      req.status === 'pending' ? 'border-[#174B3A] ring-1 ring-[#174B3A]/10' : 'border-[#E6E9E2]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#E6E9E2] gap-2">
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          req.status === 'approved' ? 'bg-[#38866B]/15 text-[#38866B]' :
                          req.status === 'pending' ? 'bg-amber-100 text-[#D99A43]' :
                          'bg-red-100 text-[#C95D54]'
                        }`}>
                          {req.status}
                        </span>
                        <span className="text-xs font-semibold text-[#737D75]">Received {req.requestedAt}</span>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-black text-[#174B3A] tabular-nums">
                          ₹{req.fareCalculated} ({req.seatsBooked} Seat)
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                      {/* Passenger Profile Summary */}
                      <div className="md:col-span-5 flex items-center gap-3">
                        <img
                          src={req.passengerAvatar}
                          alt={req.passengerName}
                          className="w-12 h-12 rounded-2xl object-cover border border-[#E6E9E2]"
                        />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-extrabold text-[#202923]">{req.passengerName}</p>
                            <ShieldCheck className="w-4 h-4 text-[#38866B]" />
                          </div>
                          <p className="text-xs text-[#737D75]">{req.passengerCollege}</p>
                          <div className="flex items-center gap-1 text-xs font-bold text-[#103629] mt-0.5">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                            <span>{req.passengerRating} Rating</span>
                          </div>
                        </div>
                      </div>

                      {/* Boarding and Drop Points */}
                      <div className="md:col-span-7 bg-[#F7F7F2] p-3.5 rounded-2xl border border-[#E6E9E2] text-xs space-y-1">
                        <p className="text-[#737D75]">
                          Trip: <span className="font-bold text-[#202923]">{ride?.source} → {ride?.destination}</span>
                        </p>
                        <p className="text-[#737D75]">
                          Requested Pickup: <span className="font-semibold text-[#174B3A]">{req.pickupLocation}</span>
                        </p>
                        {req.messageToDriver && (
                          <p className="italic text-[#202923] pt-1">
                            "{req.messageToDriver}"
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Decision Action Buttons */}
                    {req.status === 'pending' && (
                      <div className="pt-3 border-t border-[#E6E9E2] flex items-center justify-between">
                        <p className="text-xs text-[#737D75]">
                          Current available seats: <span className="font-bold text-[#174B3A]">{ride?.availableSeats}</span>
                        </p>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => rejectBooking(req.id)}
                            className="px-4 py-2 rounded-xl border border-red-200 text-[#C95D54] hover:bg-red-50 text-xs font-bold"
                          >
                            Decline
                          </button>
                          <button
                            onClick={() => acceptBooking(req.id)}
                            className="px-5 py-2 rounded-xl bg-[#174B3A] hover:bg-[#103629] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#D9E9A8]" />
                            <span>Approve & Reserve Seat</span>
                          </button>
                        </div>
                      </div>
                    )}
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
