"use client";

import React from 'react';
import Link from 'next/link';
import { useCampus } from '@/context/CampusContext';
import { Navigation } from '@/components/Navigation';
import { AdminSidebar } from '@/components/AdminSidebar';
import { 
  Users, 
  ShieldCheck, 
  Car, 
  AlertTriangle, 
  ArrowUpRight, 
  TrendingUp, 
  CheckCircle2, 
  Clock,
  MapPin
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { rides, bookings, reports, currentUser } = useCampus();

  const totalUsersCount = 842;
  const verifiedDriversCount = 128;
  const activeRidesCount = rides.filter(r => r.rideStatus === 'scheduled').length;
  const pendingReportsCount = reports.filter(r => r.status === 'pending' || r.status === 'investigating').length;

  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <AdminSidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 overflow-y-auto">
          
          {/* Header */}
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#103629] text-[#D9E9A8] text-[10px] font-bold uppercase tracking-wider">
                Authorized Admin Console
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#103629] mt-1">
                Campus Mobility Oversight
              </h1>
              <p className="text-xs text-[#737D75]">
                Real-time transport fleet oversight for Sri Eshwar College of Engineering.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#38866B] animate-pulse"></span>
              <span className="text-xs font-bold text-[#103629]">Live Gate Monitoring Active</span>
            </div>
          </div>

          {/* Operational Metrics Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-[#E6E9E2] shadow-2xs">
              <div className="flex items-center justify-between text-[#737D75]">
                <span className="text-xs font-semibold">Total Students</span>
                <Users className="w-4 h-4 text-[#174B3A]" />
              </div>
              <p className="text-2xl font-black text-[#103629] mt-2 tabular-nums">{totalUsersCount}</p>
              <p className="text-[10px] text-[#38866B] font-semibold mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +14% this semester
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E6E9E2] shadow-2xs">
              <div className="flex items-center justify-between text-[#737D75]">
                <span className="text-xs font-semibold">Verified Drivers</span>
                <ShieldCheck className="w-4 h-4 text-[#38866B]" />
              </div>
              <p className="text-2xl font-black text-[#103629] mt-2 tabular-nums">{verifiedDriversCount}</p>
              <p className="text-[10px] text-[#737D75] mt-1">RC & Licenses screened</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E6E9E2] shadow-2xs">
              <div className="flex items-center justify-between text-[#737D75]">
                <span className="text-xs font-semibold">Active Rides Today</span>
                <Car className="w-4 h-4 text-[#174B3A]" />
              </div>
              <p className="text-2xl font-black text-[#174B3A] mt-2 tabular-nums">{activeRidesCount}</p>
              <p className="text-[10px] text-[#38866B] font-semibold mt-1">Coimbatore Corridor</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E6E9E2] shadow-2xs">
              <div className="flex items-center justify-between text-[#737D75]">
                <span className="text-xs font-semibold">Safety Complaints</span>
                <AlertTriangle className="w-4 h-4 text-[#C95D54]" />
              </div>
              <p className="text-2xl font-black text-[#C95D54] mt-2 tabular-nums">{pendingReportsCount}</p>
              <p className="text-[10px] text-red-600 font-semibold mt-1">Requires review</p>
            </div>
          </div>

          {/* Activity Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Active Rides in Progress (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E6E9E2]">
                <h2 className="text-base font-extrabold text-[#103629]">Live Campus Rides</h2>
                <Link href="/admin/rides" className="text-xs font-bold text-[#174B3A] hover:underline">
                  View Full Registry →
                </Link>
              </div>

              <div className="space-y-3">
                {rides.slice(0, 3).map(ride => (
                  <div key={ride.id} className="p-4 bg-[#F7F7F2] rounded-2xl border border-[#E6E9E2] flex items-center justify-between gap-3 text-xs">
                    <div>
                      <p className="font-bold text-[#202923] flex items-center gap-1.5">
                        <span>{ride.source.split(' ')[0]}</span>
                        <span className="text-[#737D75]">→</span>
                        <span>{ride.destination.split(' ')[0]}</span>
                      </p>
                      <p className="text-[11px] text-[#737D75] mt-0.5">
                        Driver: {ride.driverName} • Plate: {ride.vehiclePlate}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#174B3A] text-white text-[10px] font-bold">
                        {ride.availableSeats} Seats Open
                      </span>
                      <p className="text-[10px] text-[#737D75] mt-1">{ride.departureTime}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pending Verifications & Quick Actions (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E9E2]">
                  <h2 className="text-base font-extrabold text-[#103629]">Driver Approvals Queue</h2>
                  <Link href="/admin/verifications" className="text-xs font-bold text-[#174B3A] hover:underline">
                    Process →
                  </Link>
                </div>

                <div className="p-3.5 bg-[#FAFBF9] rounded-2xl border border-[#E6E9E2] text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#202923]">Siddharth M. (Mech '25)</span>
                    <span className="px-2 py-0.5 rounded bg-amber-100 text-[#D99A43] font-bold text-[10px]">
                      Pending RC
                    </span>
                  </div>
                  <p className="text-[11px] text-[#737D75]">Royal Enfield Hunter 350 • TN 38 DU 5612</p>
                  <Link
                    href="/admin/verifications"
                    className="block text-center py-1.5 bg-[#174B3A] hover:bg-[#103629] text-white font-bold rounded-xl text-xs mt-2"
                  >
                    Inspect License Document
                  </Link>
                </div>
              </div>

              {/* Safety Alerts requiring admin attention */}
              <div className="bg-white rounded-3xl border border-red-200 p-6 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-[#C95D54]">
                  <AlertTriangle className="w-5 h-5" />
                  <h3 className="font-extrabold text-sm">Discipline Action Required</h3>
                </div>
                <p className="text-xs text-[#737D75] leading-relaxed">
                  1 report filed regarding unsafe phone usage on the Kinathukadavu bypass highway.
                </p>
                <Link
                  href="/admin/reports"
                  className="inline-block text-xs font-bold text-[#C95D54] underline"
                >
                  Open Incident Case File →
                </Link>
              </div>

            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
