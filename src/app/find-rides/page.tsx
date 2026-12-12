"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useCampus } from '@/context/CampusContext';
import { Navigation } from '@/components/Navigation';
import { StudentSidebar } from '@/components/StudentSidebar';
import { CAMPUS_LOCATIONS } from '@/data/mockData';
import { 
  Search, 
  MapPin, 
  ArrowRightLeft, 
  Calendar, 
  Clock, 
  Users, 
  Filter, 
  ShieldCheck, 
  Car, 
  Sparkles, 
  Check, 
  Layers, 
  SlidersHorizontal,
  ChevronRight,
  Info
} from 'lucide-react';

export default function FindRidesPage() {
  const { rides } = useCampus();

  // Search filter states
  const [source, setSource] = useState('Sri Eshwar College Campus');
  const [destination, setDestination] = useState('All Destinations');
  const [vehicleFilter, setVehicleFilter] = useState('All');
  const [minSeats, setMinSeats] = useState(1);
  const [maxPrice, setMaxPrice] = useState(100);
  const [sortBy, setSortBy] = useState<'compatibility' | 'price' | 'earliest'>('compatibility');
  
  // Selected ride highlight for the interactive map visual
  const [selectedRideId, setSelectedRideId] = useState<string>(rides[0]?.id || 'ride-101');

  // Location swap
  const handleSwap = () => {
    if (destination !== 'All Destinations') {
      const temp = source;
      setSource(destination);
      setDestination(temp);
    }
  };

  // Filtered & ranked results
  const filteredRides = useMemo(() => {
    return rides.filter(ride => {
      if (ride.rideStatus !== 'scheduled') return false;
      if (source !== 'All' && !ride.source.toLowerCase().includes(source.toLowerCase()) && !source.includes('All')) {
        // Allow flexible partial match or skip if all
      }
      if (destination !== 'All Destinations' && !ride.destination.toLowerCase().includes(destination.toLowerCase())) {
        return false;
      }
      if (vehicleFilter !== 'All' && ride.vehicleType !== vehicleFilter) {
        return false;
      }
      if (ride.availableSeats < minSeats) {
        return false;
      }
      if (ride.pricePerSeat > maxPrice) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'compatibility') return b.compatibilityScore - a.compatibilityScore;
      if (sortBy === 'price') return a.pricePerSeat - b.pricePerSeat;
      return a.departureTime.localeCompare(b.departureTime);
    });
  }, [rides, source, destination, vehicleFilter, minSeats, maxPrice, sortBy]);

  const activeRide = rides.find(r => r.id === selectedRideId) || rides[0];

  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <StudentSidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          {/* Top Search & Filter Bar */}
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#E6E9E2]">
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#103629]">Find a Campus Ride</h1>
                <p className="text-xs text-[#737D75]">Discover rides departing from your campus corridor with minimal detour.</p>
              </div>
              <span className="hidden sm:inline-block px-3 py-1 bg-[#D9E9A8] text-[#103629] text-xs font-bold rounded-full">
                {filteredRides.length} Compatible Journeys Found
              </span>
            </div>

            {/* Travel Search Fields with Swap */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              {/* Pickup */}
              <div className="md:col-span-4 relative">
                <label className="block text-[10px] font-bold text-[#737D75] uppercase tracking-wider mb-1">
                  Starting Point
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#174B3A] absolute left-3 top-3" />
                  <select
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs font-semibold rounded-xl border border-[#E6E9E2] bg-[#F7F7F2] focus:border-[#174B3A] outline-none"
                  >
                    <option value="Sri Eshwar College Campus">Sri Eshwar College Campus</option>
                    <option value="Kinathukadavu Bus Terminal">Kinathukadavu Bus Terminal</option>
                    <option value="Gandhipuram Bus Stand">Gandhipuram Bus Stand</option>
                    <option value="All">Any Starting Point</option>
                  </select>
                </div>
              </div>

              {/* Swap Button */}
              <div className="md:col-span-1 flex justify-center pt-4 md:pt-0">
                <button
                  type="button"
                  onClick={handleSwap}
                  className="p-2 rounded-full border border-[#E6E9E2] bg-white hover:bg-[#F7F7F2] text-[#174B3A] shadow-2xs transition-all"
                  title="Swap Locations"
                >
                  <ArrowRightLeft className="w-4 h-4" />
                </button>
              </div>

              {/* Destination */}
              <div className="md:col-span-4 relative">
                <label className="block text-[10px] font-bold text-[#737D75] uppercase tracking-wider mb-1">
                  Destination
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#C95D54] absolute left-3 top-3" />
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs font-semibold rounded-xl border border-[#E6E9E2] bg-[#F7F7F2] focus:border-[#174B3A] outline-none"
                  >
                    <option value="All Destinations">All Destinations</option>
                    <option value="Gandhipuram Bus Stand">Gandhipuram Bus Stand</option>
                    <option value="Coimbatore Railway Station">Coimbatore Railway Station</option>
                    <option value="Pollachi Bus Stand">Pollachi Bus Stand</option>
                    <option value="Sri Eshwar College Campus">Sri Eshwar College Campus</option>
                  </select>
                </div>
              </div>

              {/* Seats Needed */}
              <div className="md:col-span-3">
                <label className="block text-[10px] font-bold text-[#737D75] uppercase tracking-wider mb-1">
                  Seats Needed
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 text-[#737D75] absolute left-3 top-3" />
                  <select
                    value={minSeats}
                    onChange={(e) => setMinSeats(Number(e.target.value))}
                    className="w-full pl-9 pr-3 py-2 text-xs font-semibold rounded-xl border border-[#E6E9E2] bg-[#F7F7F2] focus:border-[#174B3A] outline-none"
                  >
                    <option value={1}>1 Seat</option>
                    <option value={2}>2 Seats</option>
                    <option value={3}>3+ Seats</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Filter Pills row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E6E9E2]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-[#737D75] flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5" /> Filter Vehicle:
                </span>
                {['All', 'Sedan', 'Hatchback', 'SUV', 'Electric EV', 'Motorbike'].map(type => (
                  <button
                    key={type}
                    onClick={() => setVehicleFilter(type)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                      vehicleFilter === type 
                        ? 'bg-[#174B3A] text-white shadow-xs' 
                        : 'bg-[#F7F7F2] text-[#737D75] hover:bg-[#A8BDA9]/20'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {/* Sort selector */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#737D75] font-semibold">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e: any) => setSortBy(e.target.value)}
                  className="px-2.5 py-1 rounded-lg border border-[#E6E9E2] bg-white font-semibold text-[#202923] outline-none"
                >
                  <option value="compatibility">Highest Compatibility</option>
                  <option value="price">Lowest Fare</option>
                  <option value="earliest">Earliest Departure</option>
                </select>
              </div>
            </div>
          </div>

          {/* TWO COLUMN DISCOVERY LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT: Ranked Ride Result Cards (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              {filteredRides.length === 0 ? (
                <div className="bg-white rounded-3xl border border-[#E6E9E2] p-12 text-center space-y-3">
                  <Car className="w-10 h-10 text-neutral-300 mx-auto" />
                  <h3 className="font-bold text-base text-[#103629]">No matching rides currently found</h3>
                  <p className="text-xs text-[#737D75] max-w-sm mx-auto">
                    Try relaxing your filter parameters, or create a recurring commute schedule so peer drivers can be alerted.
                  </p>
                  <button
                    onClick={() => {
                      setSource('All');
                      setDestination('All Destinations');
                      setVehicleFilter('All');
                    }}
                    className="px-4 py-2 bg-[#174B3A] text-white text-xs font-bold rounded-xl mt-2"
                  >
                    Reset Search Filters
                  </button>
                </div>
              ) : (
                filteredRides.map(ride => {
                  const isSelected = ride.id === selectedRideId;
                  return (
                    <div
                      key={ride.id}
                      onClick={() => setSelectedRideId(ride.id)}
                      className={`cursor-pointer bg-white rounded-3xl p-5 border transition-all duration-200 relative ${
                        isSelected 
                          ? 'border-[#174B3A] shadow-md ring-2 ring-[#174B3A]/10' 
                          : 'border-[#E6E9E2] hover:border-[#A8BDA9] hover:shadow-xs'
                      }`}
                    >
                      {/* Top Driver Header */}
                      <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E6E9E2]">
                        <div className="flex items-center gap-3">
                          <img
                            src={ride.driverAvatar}
                            alt={ride.driverName}
                            className="w-11 h-11 rounded-2xl object-cover border border-[#E6E9E2]"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-extrabold text-sm text-[#202923]">{ride.driverName}</span>
                              <span className="inline-flex items-center text-[#38866B]" title="Verified College Student">
                                <ShieldCheck className="w-4 h-4" />
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-[#737D75] mt-0.5">
                              <span className="font-bold text-[#103629]">{ride.driverRating} ★</span>
                              <span>({ride.driverReviewsCount} trips)</span>
                              <span>•</span>
                              <span>{ride.driverCollege.split(' ')[0]}</span>
                            </div>
                          </div>
                        </div>

                        {/* Compatibility Badge */}
                        <div className="text-right">
                          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#174B3A] text-white text-xs font-extrabold tabular-nums shadow-2xs">
                            <Sparkles className="w-3 h-3 text-[#D9E9A8]" />
                            {ride.compatibilityScore}% Compatible
                          </div>
                          <p className="text-[10px] text-[#38866B] font-semibold mt-1">
                            {ride.estimatedDetour}
                          </p>
                        </div>
                      </div>

                      {/* Journey Details */}
                      <div className="py-3.5 space-y-2">
                        <div className="flex items-start gap-2.5">
                          <div className="flex flex-col items-center mt-1">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#174B3A]"></span>
                            <span className="w-0.5 h-6 bg-[#E6E9E2] my-0.5"></span>
                            <span className="w-2.5 h-2.5 rounded-full bg-[#C95D54]"></span>
                          </div>
                          <div className="flex-1 space-y-2">
                            <div>
                              <p className="text-xs font-extrabold text-[#202923]">{ride.source}</p>
                              <p className="text-[10px] text-[#737D75]">{ride.sourceLandmark}</p>
                            </div>
                            <div>
                              <p className="text-xs font-extrabold text-[#202923]">{ride.destination}</p>
                              <p className="text-[10px] text-[#737D75]">{ride.destinationLandmark}</p>
                            </div>
                          </div>
                        </div>

                        {/* Intermediate stops if any */}
                        {ride.intermediateStops.length > 0 && (
                          <div className="pl-6 pt-1">
                            <div className="flex items-center gap-1 text-[11px] text-[#737D75]">
                              <span className="font-semibold text-[#174B3A]">Boarding points:</span>
                              <span>{ride.intermediateStops.map(s => s.name).join(', ')}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Reasons pill */}
                      <div className="bg-[#F7F7F2] p-2.5 rounded-xl border border-[#E6E9E2] text-[11px] text-[#737D75] space-y-1">
                        <p className="font-bold text-[#103629] text-[10px] uppercase tracking-wider">Why this matches your route:</p>
                        <p>• {ride.compatibilityReasons[0]}</p>
                      </div>

                      {/* Bottom Action Footer */}
                      <div className="mt-4 pt-3 border-t border-[#E6E9E2] flex items-center justify-between">
                        <div className="flex items-center gap-3 text-xs text-[#737D75]">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {ride.departureTime}
                          </span>
                          <span>•</span>
                          <span className="font-bold text-[#174B3A]">{ride.availableSeats} seats open</span>
                          <span>•</span>
                          <span>{ride.vehicleModel}</span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-base font-black text-[#174B3A] tabular-nums">
                            ₹{ride.pricePerSeat}
                          </span>
                          <Link
                            href={`/rides/${ride.id}`}
                            className="px-4 py-2 rounded-xl bg-[#174B3A] hover:bg-[#103629] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1"
                          >
                            <span>Request Seat</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* RIGHT: Visual Interactive-Looking Route Map (5 cols) */}
            <div className="lg:col-span-5 sticky top-[80px]">
              <div className="bg-white rounded-3xl border border-[#E6E9E2] p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-[#E6E9E2]">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#174B3A] animate-ping"></div>
                    <span className="text-xs font-extrabold text-[#103629] uppercase tracking-wider">
                      Live Corridor Trajectory
                    </span>
                  </div>
                  <span className="text-[11px] text-[#38866B] font-bold">
                    {activeRide ? activeRide.vehicleModel : 'Corridor View'}
                  </span>
                </div>

                {/* SVG Visual Map Preview for Selected Ride */}
                <div className="relative h-[340px] bg-[#F7F7F2] rounded-2xl border border-[#E6E9E2] overflow-hidden flex items-center justify-center">
                  {/* Grid Lines */}
                  <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none">
                    <defs>
                      <pattern id="discovery-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#A8BDA9" strokeWidth="0.8" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#discovery-grid)" />
                  </svg>

                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 320" fill="none">
                    {/* Highway Path */}
                    <path
                      d="M 80 270 C 130 200, 220 180, 320 60"
                      stroke="#E6E9E2"
                      strokeWidth="14"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 80 270 C 130 200, 220 180, 320 60"
                      stroke="#174B3A"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />

                    {/* Source Point */}
                    <g transform="translate(80, 270)">
                      <circle r="12" fill="#174B3A" />
                      <circle r="5" fill="#D9E9A8" />
                      <text x="-35" y="24" fill="#103629" fontSize="10" fontWeight="700">
                        {activeRide?.source.split(' ')[0] || 'Start'}
                      </text>
                    </g>

                    {/* Intermediate Waypoint */}
                    <g transform="translate(200, 180)">
                      <circle r="7" fill="#D99A43" />
                      <circle r="3" fill="#FFFFFF" />
                      <text x="12" y="4" fill="#737D75" fontSize="9" fontWeight="600">
                        Pickup Waypoint
                      </text>
                    </g>

                    {/* Destination Point */}
                    <g transform="translate(320, 60)">
                      <circle r="12" fill="#C95D54" />
                      <circle r="5" fill="#FFFFFF" />
                      <text x="-40" y="-14" fill="#103629" fontSize="10" fontWeight="700">
                        {activeRide?.destination.split(' ')[0] || 'End'}
                      </text>
                    </g>
                  </svg>

                  {/* Active Selected Driver Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-[#E6E9E2] shadow-sm">
                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <p className="font-extrabold text-[#202923]">{activeRide?.driverName}</p>
                        <p className="text-[10px] text-[#737D75]">{activeRide?.vehiclePlate} • {activeRide?.estimatedDuration}</p>
                      </div>
                      <span className="font-extrabold text-sm text-[#174B3A] tabular-nums">
                        ₹{activeRide?.pricePerSeat}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Intelligent Compatibility Reasons Card */}
                {activeRide && (
                  <div className="space-y-2 pt-1">
                    <p className="text-xs font-extrabold text-[#103629]">Route Analysis for Selected Ride:</p>
                    <div className="space-y-1.5 text-xs text-[#737D75]">
                      {activeRide.compatibilityReasons.map((reason, idx) => (
                        <div key={idx} className="flex items-start gap-2 bg-[#F7F7F2] p-2 rounded-lg border border-[#E6E9E2]">
                          <Check className="w-3.5 h-3.5 text-[#38866B] shrink-0 mt-0.5" />
                          <span>{reason}</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      href={`/rides/${activeRide.id}`}
                      className="block w-full py-2.5 rounded-xl bg-[#174B3A] hover:bg-[#103629] text-white text-center font-bold text-xs transition-colors mt-3"
                    >
                      Inspect Full Journey Details
                    </Link>
                  </div>
                )}
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
