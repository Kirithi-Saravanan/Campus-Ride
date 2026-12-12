"use client";

import React, { useState } from 'react';
import { useCampus } from '@/context/CampusContext';
import { Navigation } from '@/components/Navigation';
import { AdminSidebar } from '@/components/AdminSidebar';
import { Car, Clock, MapPin, Users, Search, AlertCircle } from 'lucide-react';

export default function AdminRidesPage() {
  const { rides, cancelRide } = useCampus();
  const [filterStatus, setFilterStatus] = useState('all');

  const filtered = rides.filter(r => {
    if (filterStatus === 'all') return true;
    return r.rideStatus === filterStatus;
  });

  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <AdminSidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#103629]">Campus Ride Registry</h1>
              <p className="text-xs text-[#737D75]">All vehicle journeys scheduled, active, or completed across college transport corridors.</p>
            </div>

            <span className="px-3 py-1 bg-[#174B3A] text-white text-xs font-bold rounded-full">
              {rides.length} Registered Trips
            </span>
          </div>

          <div className="space-y-4">
            {filtered.map(ride => (
              <div key={ride.id} className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#E6E9E2] gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      ride.rideStatus === 'scheduled' ? 'bg-[#38866B]/15 text-[#38866B]' :
                      ride.rideStatus === 'completed' ? 'bg-neutral-100 text-[#737D75]' :
                      'bg-red-100 text-[#C95D54]'
                    }`}>
                      {ride.rideStatus}
                    </span>
                    <span className="text-xs font-bold text-[#737D75]">{ride.date} • {ride.departureTime}</span>
                  </div>

                  <span className="text-sm font-black text-[#174B3A] tabular-nums">
                    ₹{ride.pricePerSeat} / seat ({ride.availableSeats} of {ride.totalSeats} seats open)
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="font-extrabold text-[#202923] text-sm flex items-center gap-1.5">
                      <span>{ride.source}</span>
                      <span className="text-[#737D75]">→</span>
                      <span>{ride.destination}</span>
                    </p>
                    <p className="text-[#737D75] mt-1">Vehicle: {ride.vehicleModel} ({ride.vehiclePlate})</p>
                  </div>

                  <div className="p-3 bg-[#F7F7F2] rounded-xl border border-[#E6E9E2] space-y-1">
                    <p className="font-bold text-[#202923]">Driver: {ride.driverName}</p>
                    <p className="text-[#737D75]">{ride.driverCollege}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E6E9E2] flex items-center justify-between text-xs">
                  <span className="text-[#737D75]">Ride ID: {ride.id}</span>
                  {ride.rideStatus === 'scheduled' && (
                    <button
                      onClick={() => cancelRide(ride.id)}
                      className="text-[#C95D54] font-bold hover:underline"
                    >
                      Admin Terminate Ride
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
}
