"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Car, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Users, 
  Sparkles, 
  Leaf, 
  Compass, 
  Shield, 
  Repeat,
  Navigation as NavIcon
} from 'lucide-react';
import { Navigation } from '@/components/Navigation';

export default function LandingPage() {
  const [selectedRoute, setSelectedRoute] = useState<'gandhipuram' | 'railway' | 'pollachi'>('gandhipuram');

  return (
    <div className="min-h-screen bg-[#F7F7F2] text-[#202923]">
      <Navigation />

      {/* HERO SECTION - Editorial layout */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-[#E6E9E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#174B3A]/10 text-[#174B3A] text-xs font-bold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                Campus Mobility, Reimagined
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#103629] tracking-tight leading-[1.12]">
                Your journey is <br className="hidden sm:inline" />
                <span className="text-[#174B3A] relative inline-block">
                  better shared.
                  <span className="absolute bottom-1 left-0 w-full h-2.5 bg-[#D9E9A8]/60 -z-10 rounded"></span>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#737D75] leading-relaxed max-w-xl">
                The smart ride-sharing network tailored exclusively for verified college students and campus faculty. Coordinate daily commutes, split fuel expenses, and travel with peer drivers you can trust.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <Link
                  href="/find-rides"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#174B3A] text-white font-semibold text-base hover:bg-[#103629] shadow-sm hover:shadow-md transition-all group"
                >
                  Find your ride
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/offer-ride"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white border border-[#E6E9E2] text-[#202923] font-semibold text-base hover:bg-[#A8BDA9]/20 hover:border-[#A8BDA9] transition-all"
                >
                  <Car className="w-4 h-4 text-[#174B3A]" />
                  Offer a ride
                </Link>
              </div>

              {/* Trust Metric Badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-[#E6E9E2]">
                <div>
                  <p className="text-2xl font-extrabold text-[#174B3A] tabular-nums">100%</p>
                  <p className="text-xs text-[#737D75] mt-0.5 font-medium">Verified College IDs</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#174B3A] tabular-nums">4.92 ★</p>
                  <p className="text-xs text-[#737D75] mt-0.5 font-medium">Peer Driver Rating</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-[#174B3A] tabular-nums">₹40–80</p>
                  <p className="text-xs text-[#737D75] mt-0.5 font-medium">Avg. Student Fare</p>
                </div>
              </div>
            </div>

            {/* Right Hero Visual: Interactive Vector Campus Map Experience */}
            <div className="lg:col-span-6 relative">
              <div className="relative bg-white rounded-3xl border border-[#E6E9E2] p-5 sm:p-6 shadow-xl shadow-forest/5 overflow-hidden">
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-4 border-b border-[#E6E9E2]">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#38866B] animate-ping"></div>
                    <span className="text-xs font-bold text-[#103629] uppercase tracking-wider">Live Campus Corridor</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#737D75]">
                    <span className="px-2 py-0.5 bg-[#F7F7F2] rounded-md font-medium border border-[#E6E9E2]">NH 83 Route</span>
                  </div>
                </div>

                {/* SVG Visual Stylized Map */}
                <div className="relative h-[340px] sm:h-[380px] bg-[#FAFBF9] rounded-2xl my-4 border border-[#E6E9E2]/80 overflow-hidden flex items-center justify-center p-4">
                  {/* Map Grid Pattern */}
                  <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="campus-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#A8BDA9" strokeWidth="0.8" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#campus-grid)" />
                  </svg>

                  {/* Route Paths */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 380" fill="none">
                    {/* Background Road Corridor */}
                    <path
                      d="M 120 300 Q 180 230 250 190 T 400 80"
                      stroke="#E6E9E2"
                      strokeWidth="16"
                      strokeLinecap="round"
                    />
                    {/* Active Route Highlight */}
                    <path
                      d="M 120 300 Q 180 230 250 190 T 400 80"
                      stroke="#174B3A"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeDasharray="6 6"
                      className="animate-pulse"
                    />

                    {/* Secondary Route to Pollachi */}
                    <path
                      d="M 120 300 Q 140 330 200 350"
                      stroke="#A8BDA9"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    {/* Waypoint Markers */}
                    {/* College Campus Hub */}
                    <g transform="translate(120, 300)">
                      <circle r="14" fill="#174B3A" />
                      <circle r="6" fill="#D9E9A8" />
                      <text x="-40" y="28" fill="#103629" fontSize="12" fontWeight="700">Sri Eshwar Campus</text>
                    </g>

                    {/* Kinathukadavu Pickup */}
                    <g transform="translate(210, 220)">
                      <circle r="8" fill="#D99A43" />
                      <circle r="4" fill="#FFFFFF" />
                      <text x="14" y="4" fill="#737D75" fontSize="10" fontWeight="600">Kinathukadavu Toll</text>
                    </g>

                    {/* Malumichampatti */}
                    <g transform="translate(290, 160)">
                      <circle r="8" fill="#38866B" />
                      <circle r="4" fill="#FFFFFF" />
                      <text x="14" y="4" fill="#737D75" fontSize="10" fontWeight="600">Malumichampatti</text>
                    </g>

                    {/* Gandhipuram Terminal */}
                    <g transform="translate(400, 80)">
                      <circle r="14" fill="#103629" />
                      <circle r="6" fill="#FFFFFF" />
                      <text x="-50" y="-18" fill="#103629" fontSize="12" fontWeight="700">Gandhipuram Stand</text>
                    </g>
                  </svg>

                  {/* Floating Ride Availability Card */}
                  <div className="absolute top-4 left-4 right-4 sm:right-auto sm:w-72 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border border-[#E6E9E2] shadow-lg">
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E6E9E2]">
                      <div className="flex items-center gap-2">
                        <img 
                          src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&q=80" 
                          alt="Arun P" 
                          className="w-7 h-7 rounded-full object-cover"
                        />
                        <div>
                          <p className="text-xs font-bold text-[#202923]">Arun Prasath (CSE)</p>
                          <p className="text-[10px] text-[#38866B] font-semibold">97% Route Match</p>
                        </div>
                      </div>
                      <span className="text-xs font-extrabold text-[#174B3A] tabular-nums">₹75</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[#737D75]">
                      <span>Departing 5:00 PM</span>
                      <span className="font-semibold text-[#174B3A] bg-[#D9E9A8]/40 px-2 py-0.5 rounded">2 seats left</span>
                    </div>
                  </div>
                </div>

                {/* Corridor Selector Chips */}
                <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                  <span className="text-[#737D75] font-medium hidden sm:inline">Frequent Hubs:</span>
                  <div className="flex items-center gap-1.5 w-full sm:w-auto">
                    <button
                      onClick={() => setSelectedRoute('gandhipuram')}
                      className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg font-medium transition-all ${
                        selectedRoute === 'gandhipuram'
                          ? 'bg-[#174B3A] text-white shadow-xs'
                          : 'bg-[#F7F7F2] text-[#737D75] hover:bg-[#A8BDA9]/20'
                      }`}
                    >
                      Gandhipuram
                    </button>
                    <button
                      onClick={() => setSelectedRoute('railway')}
                      className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg font-medium transition-all ${
                        selectedRoute === 'railway'
                          ? 'bg-[#174B3A] text-white shadow-xs'
                          : 'bg-[#F7F7F2] text-[#737D75] hover:bg-[#A8BDA9]/20'
                      }`}
                    >
                      CBE Railway Stn
                    </button>
                    <button
                      onClick={() => setSelectedRoute('pollachi')}
                      className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg font-medium transition-all ${
                        selectedRoute === 'pollachi'
                          ? 'bg-[#174B3A] text-white shadow-xs'
                          : 'bg-[#F7F7F2] text-[#737D75] hover:bg-[#A8BDA9]/20'
                      }`}
                    >
                      Pollachi Stand
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* HOW CAMPUSRIDE WORKS — 3 Step Editorial Journey */}
      <section id="how-it-works" className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <p className="text-xs font-bold uppercase tracking-wider text-[#174B3A]">Seamless Coordination</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#103629]">
            Three steps from campus gate to your doorstep.
          </h2>
          <p className="text-base text-[#737D75]">
            No messy WhatsApp groups, arbitrary fare bargaining, or standing in crowded public bus queues after long lab hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="bg-white rounded-2xl p-7 border border-[#E6E9E2] relative hover:border-[#A8BDA9] transition-all group">
            <span className="text-5xl font-black text-[#A8BDA9]/30 absolute top-5 right-6 tabular-nums">01</span>
            <div className="w-12 h-12 rounded-xl bg-[#174B3A]/10 text-[#174B3A] flex items-center justify-center mb-6">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#103629] mb-2">Discover compatible routes</h3>
            <p className="text-sm text-[#737D75] leading-relaxed">
              Input your destination and preferred departure timing. Our intelligent algorithm scores compatibility along shared campus arterial roads.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-2xl p-7 border border-[#E6E9E2] relative hover:border-[#A8BDA9] transition-all group">
            <span className="text-5xl font-black text-[#A8BDA9]/30 absolute top-5 right-6 tabular-nums">02</span>
            <div className="w-12 h-12 rounded-xl bg-[#174B3A]/10 text-[#174B3A] flex items-center justify-center mb-6">
              <ShieldCheck className="w-6 h-6 text-[#38866B]" />
            </div>
            <h3 className="text-xl font-bold text-[#103629] mb-2">Connect with verified peers</h3>
            <p className="text-sm text-[#737D75] leading-relaxed">
              Review verified student profiles, department details, vehicle ratings, and detour delays before confirming your seat.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-2xl p-7 border border-[#E6E9E2] relative hover:border-[#A8BDA9] transition-all group">
            <span className="text-5xl font-black text-[#A8BDA9]/30 absolute top-5 right-6 tabular-nums">03</span>
            <div className="w-12 h-12 rounded-xl bg-[#174B3A]/10 text-[#174B3A] flex items-center justify-center mb-6">
              <Car className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#103629] mb-2">Travel in safety & comfort</h3>
            <p className="text-sm text-[#737D75] leading-relaxed">
              Board at campus designated pickup points. Split fuel costs transparently with fair automated caps calculated per seat.
            </p>
          </div>
        </div>
      </section>

      {/* INTELLIGENT ROUTE MATCHING & COMPATIBILITY SPOTLIGHT */}
      <section className="py-16 bg-white border-y border-[#E6E9E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D9E9A8] text-[#103629] text-xs font-bold">
                <NavIcon className="w-3.5 h-3.5" />
                Intelligent Corridor Matching
              </div>
              <h2 className="text-3xl font-extrabold text-[#103629]">
                Beyond exact point-to-point matching.
              </h2>
              <p className="text-[#737D75] text-sm leading-relaxed">
                Traditional carpooling fails because two students rarely travel from the exact same street corner to the exact same gate.
              </p>
              <p className="text-[#737D75] text-sm leading-relaxed">
                CampusRide identifies pickup waypoints along the driver's natural route, calculating minimal detours (e.g., +4 mins) so drivers never go significantly out of their way.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#38866B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-[#202923]">Corridor Proximity Scoring</p>
                    <p className="text-xs text-[#737D75]">Calculates deviation metrics along primary college commute routes.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#38866B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-[#202923]">Standardized Campus Pickup Points</p>
                    <p className="text-xs text-[#737D75]">Designated boarding gates eliminate confusing pickup coordination.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Match Breakdown */}
            <div className="lg:col-span-7 bg-[#F7F7F2] p-6 sm:p-8 rounded-3xl border border-[#E6E9E2]">
              <div className="bg-white rounded-2xl p-6 border border-[#E6E9E2] shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E9E2]">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#737D75]">Compatibility Breakdown</span>
                  <span className="px-3 py-1 bg-[#174B3A] text-white text-xs font-bold rounded-full tabular-nums">
                    97% Matched
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span>Route Trajectory Alignment</span>
                      <span className="text-[#174B3A] font-bold">98%</span>
                    </div>
                    <div className="w-full bg-[#E6E9E2] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#174B3A] h-full rounded-full" style={{ width: '98%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span>Timing Synchronization (±10 min window)</span>
                      <span className="text-[#174B3A] font-bold">95%</span>
                    </div>
                    <div className="w-full bg-[#E6E9E2] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#174B3A] h-full rounded-full" style={{ width: '95%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span>Detour Impact (+4 mins maximum)</span>
                      <span className="text-[#38866B] font-bold">Optimal</span>
                    </div>
                    <div className="w-full bg-[#E6E9E2] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#38866B] h-full rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E6E9E2] text-xs text-[#737D75] italic">
                  "Driver Arun is travelling via Kinathukadavu on his regular route. Dropping you at Sundarapuram requires only 0.8 km deviation."
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VERIFIED CAMPUS COMMUNITY & SAFETY */}
      <section id="safety" className="py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-[#E6E9E2]">
                <ShieldCheck className="w-8 h-8 text-[#38866B] mb-3" />
                <h4 className="font-bold text-[#103629] text-base mb-1">Institution Auth</h4>
                <p className="text-xs text-[#737D75] leading-relaxed">
                  Only students with active college email addresses and verified IDs can access ride listings.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E6E9E2]">
                <Car className="w-8 h-8 text-[#174B3A] mb-3" />
                <h4 className="font-bold text-[#103629] text-base mb-1">Driver Screening</h4>
                <p className="text-xs text-[#737D75] leading-relaxed">
                  Driving licenses, vehicle RC documents, and registration plates vetted by campus administration.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E6E9E2]">
                <Users className="w-8 h-8 text-[#D99A43] mb-3" />
                <h4 className="font-bold text-[#103629] text-base mb-1">Peer Ratings</h4>
                <p className="text-xs text-[#737D75] leading-relaxed">
                  Two-way reviews after each completed trip maintain accountability and mutual courtesy.
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#E6E9E2]">
                <Shield className="w-8 h-8 text-[#C95D54] mb-3" />
                <h4 className="font-bold text-[#103629] text-base mb-1">Emergency SOS</h4>
                <p className="text-xs text-[#737D75] leading-relaxed">
                  Instant journey status sharing with designated parent or guardian emergency contacts.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5 order-1 lg:order-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#174B3A]">Trust First Foundation</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#103629]">
              Safety built specifically for university environments.
            </h2>
            <p className="text-base text-[#737D75] leading-relaxed">
              Unlike public commercial ride apps where drivers are anonymous contractors, CampusRide operates within a trusted college circle. You share rides with classmates, seniors, and campus colleagues.
            </p>
            <div className="pt-2">
              <Link 
                href="/register" 
                className="inline-flex items-center gap-2 text-sm font-bold text-[#174B3A] hover:text-[#103629] underline decoration-2 underline-offset-4"
              >
                Learn how we verify university credentials
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* RECURRING COMMUTES & WEEKLY PLANNER INTRO */}
      <section id="recurring" className="py-20 bg-white border-y border-[#E6E9E2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#174B3A]/10 text-[#174B3A] text-xs font-bold">
            <Repeat className="w-3.5 h-3.5" />
            Set Once, Travel Every Week
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#103629]">
            Never book every morning from scratch.
          </h2>
          <p className="text-base text-[#737D75]">
            Save your weekly schedule: Monday morning campus arrivals, Wednesday evening lab returns, or Friday hostel-to-home journeys.
          </p>
        </div>

        <div className="max-w-4xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 px-4">
          <div className="bg-[#F7F7F2] p-6 rounded-2xl border border-[#E6E9E2]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold px-2.5 py-1 bg-[#174B3A] text-white rounded-md">Every Friday</span>
              <span className="text-xs font-semibold text-[#38866B]">14 students match</span>
            </div>
            <p className="font-bold text-base text-[#202923]">Campus to Gandhipuram</p>
            <p className="text-xs text-[#737D75] mt-1">Preferred Time: 5:00 PM – 5:30 PM</p>
            <div className="mt-4 pt-3 border-t border-[#E6E9E2] flex items-center justify-between text-xs">
              <span className="text-[#737D75]">Role: Driver (Hyundai i20)</span>
              <span className="font-bold text-[#174B3A]">Auto-matched</span>
            </div>
          </div>

          <div className="bg-[#F7F7F2] p-6 rounded-2xl border border-[#E6E9E2]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold px-2.5 py-1 bg-[#174B3A] text-white rounded-md">Every Monday</span>
              <span className="text-xs font-semibold text-[#38866B]">9 students match</span>
            </div>
            <p className="font-bold text-base text-[#202923]">Coimbatore Junction to Campus</p>
            <p className="text-xs text-[#737D75] mt-1">Preferred Time: 7:45 AM – 8:15 AM</p>
            <div className="mt-4 pt-3 border-t border-[#E6E9E2] flex items-center justify-between text-xs">
              <span className="text-[#737D75]">Role: Passenger</span>
              <span className="font-bold text-[#174B3A]">Auto-matched</span>
            </div>
          </div>
        </div>
      </section>

      {/* SUSTAINABILITY & COST SAVINGS IMPACT */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#103629] text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D9E9A8] text-[#103629] text-xs font-bold">
              <Leaf className="w-3.5 h-3.5" />
              Greener Campus Footprint
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Shared journeys. Cleaner air. Significant fuel savings.
            </h2>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed">
              By consolidating individual personal vehicles and empty seats into shared campus pools, students reduce campus parking congestion and cut down weekly travel expenses by up to 60%.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-8 border-t border-white/10">
            <div>
              <p className="text-3xl font-extrabold text-[#D9E9A8] tabular-nums">1,240+</p>
              <p className="text-xs text-white/70 mt-1">Campus Rides Completed</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-[#D9E9A8] tabular-nums">4.8 T</p>
              <p className="text-xs text-white/70 mt-1">CO₂ Emissions Avoided</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-[#D9E9A8] tabular-nums">₹3.8L</p>
              <p className="text-xs text-white/70 mt-1">Student Commute Savings</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold text-[#D9E9A8] tabular-nums">850+</p>
              <p className="text-xs text-white/70 mt-1">Verified Student Members</p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-16 text-center max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-extrabold text-[#103629] mb-4">
          Ready to coordinate your next campus journey?
        </h2>
        <p className="text-[#737D75] text-base mb-8 max-w-xl mx-auto">
          Join your college network with your institutional email. Find a carpool for this weekend or offer your empty seats.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/register"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#174B3A] text-white font-bold hover:bg-[#103629] shadow-sm transition-all"
          >
            Create Student Account
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white border border-[#E6E9E2] text-[#202923] font-semibold hover:bg-neutral-100 transition-all"
          >
            Demo Login
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-[#E6E9E2] py-12 text-sm text-[#737D75]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#174B3A] text-white flex items-center justify-center font-bold text-xs">
              CR
            </div>
            <span className="font-bold text-[#103629]">CampusRide Mobility</span>
            <span className="text-xs text-neutral-400">© 2026. Sri Eshwar Campus Deployment.</span>
          </div>

          <div className="flex items-center gap-6 text-xs">
            <Link href="/find-rides" className="hover:text-[#174B3A]">Find a Ride</Link>
            <Link href="/offer-ride" className="hover:text-[#174B3A]">Offer Seats</Link>
            <Link href="/dashboard" className="hover:text-[#174B3A]">Student Portal</Link>
            <Link href="/admin" className="hover:text-[#174B3A]">College Admin</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
