"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCampus } from '@/context/CampusContext';
import { Navigation } from '@/components/Navigation';
import { StudentSidebar } from '@/components/StudentSidebar';
import { CAMPUS_LOCATIONS } from '@/data/mockData';
import { 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  MapPin, 
  Clock, 
  Car, 
  CreditCard, 
  Sparkles, 
  Plus, 
  Trash2, 
  ShieldCheck, 
  ArrowRight 
} from 'lucide-react';

export default function OfferRidePage() {
  const router = useRouter();
  const { currentUser, publishRide } = useCampus();

  const [step, setStep] = useState(1);

  // Form states
  const [source, setSource] = useState('Sri Eshwar College Campus');
  const [sourceLandmark, setSourceLandmark] = useState('Main Gate Archway');
  const [destination, setDestination] = useState('Gandhipuram Bus Stand');
  const [destinationLandmark, setDestinationLandmark] = useState('Opposite Cross Cut Signal');
  const [intermediateStops, setIntermediateStops] = useState<{ id: string; name: string; estimatedTime: string }[]>([
    { id: '1', name: 'Kinathukadavu Toll Plaza', estimatedTime: '5:15 PM' }
  ]);
  const [newStopName, setNewStopName] = useState('');

  const [date, setDate] = useState('2026-11-28');
  const [departureTime, setDepartureTime] = useState('5:00 PM');
  const [estimatedDuration, setEstimatedDuration] = useState('50 mins');

  const [vehicleType, setVehicleType] = useState<'Sedan' | 'Hatchback' | 'SUV' | 'Electric EV' | 'Motorbike'>('Hatchback');
  const [vehicleModel, setVehicleModel] = useState(currentUser.vehicle?.model || 'Hyundai i20 Asta');
  const [vehiclePlate, setVehiclePlate] = useState(currentUser.vehicle?.plateNumber || 'TN 38 CS 4410');
  const [totalSeats, setTotalSeats] = useState(3);

  const [pricePerSeat, setPricePerSeat] = useState(70);
  const [estimatedDetour, setEstimatedDetour] = useState('+5 mins max');
  const [notes, setNotes] = useState('Heading home for the weekend. AC on, music requests welcome.');
  const [femaleOnly, setFemaleOnly] = useState(false);

  const addIntermediateStop = () => {
    if (!newStopName.trim()) return;
    setIntermediateStops(prev => [
      ...prev,
      { id: Date.now().toString(), name: newStopName.trim(), estimatedTime: 'Mid-trip' }
    ]);
    setNewStopName('');
  };

  const removeStop = (id: string) => {
    setIntermediateStops(prev => prev.filter(s => s.id !== id));
  };

  const handlePublish = () => {
    const newRideId = publishRide({
      source,
      sourceLandmark,
      destination,
      destinationLandmark,
      intermediateStops,
      date,
      departureTime,
      estimatedDuration,
      estimatedDetour,
      totalSeats,
      availableSeats: totalSeats,
      pricePerSeat,
      vehicleType,
      vehicleModel,
      vehiclePlate,
      rideStatus: 'scheduled',
      notes,
      femaleOnly
    });

    router.push(`/rides/${newRideId}`);
  };

  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <StudentSidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          {/* Header & Stepper */}
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E6E9E2]">
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#103629]">Offer a Campus Ride</h1>
                <p className="text-xs text-[#737D75]">Publish your scheduled journey to share seats and split fuel costs with fellow students.</p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#174B3A] bg-[#D9E9A8]/40 px-3 py-1.5 rounded-full">
                <ShieldCheck className="w-4 h-4 text-[#38866B]" />
                <span>Verified Driver: {currentUser.name}</span>
              </div>
            </div>

            {/* Stepper Progress */}
            <div className="grid grid-cols-5 gap-2 pt-5">
              {[
                { num: 1, label: 'Route' },
                { num: 2, label: 'Schedule' },
                { num: 3, label: 'Vehicle' },
                { num: 4, label: 'Preferences' },
                { num: 5, label: 'Publish' }
              ].map(s => {
                const isPassed = step > s.num;
                const isCurrent = step === s.num;
                return (
                  <div key={s.num} className="text-center space-y-1">
                    <div className={`h-1.5 rounded-full transition-all ${
                      isPassed ? 'bg-[#38866B]' : isCurrent ? 'bg-[#174B3A]' : 'bg-[#E6E9E2]'
                    }`}></div>
                    <p className={`text-[11px] font-bold ${
                      isCurrent ? 'text-[#174B3A]' : isPassed ? 'text-[#38866B]' : 'text-[#737D75]'
                    }`}>
                      {s.num}. {s.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form Content Steps */}
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 sm:p-8 shadow-xs max-w-3xl mx-auto">
            
            {/* STEP 1: ROUTE */}
            {step === 1 && (
              <div className="space-y-5 animate-in fade-in-50 duration-200">
                <div className="border-b border-[#E6E9E2] pb-3">
                  <h2 className="text-lg font-extrabold text-[#103629]">Step 1: Define Your Route</h2>
                  <p className="text-xs text-[#737D75]">Specify starting location, destination, and intermediate boarding points.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                      Starting Location
                    </label>
                    <input
                      type="text"
                      value={source}
                      onChange={(e) => setSource(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E9E2] text-sm font-semibold focus:border-[#174B3A] outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Pickup landmark (e.g. Mechanical Block Portico)"
                      value={sourceLandmark}
                      onChange={(e) => setSourceLandmark(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg border border-[#E6E9E2] text-xs mt-1.5 focus:border-[#174B3A] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                      Final Destination
                    </label>
                    <input
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E9E2] text-sm font-semibold focus:border-[#174B3A] outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Drop landmark (e.g. Main Clock Tower / Bus Bay 3)"
                      value={destinationLandmark}
                      onChange={(e) => setDestinationLandmark(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg border border-[#E6E9E2] text-xs mt-1.5 focus:border-[#174B3A] outline-none"
                    />
                  </div>

                  {/* Intermediate Stops */}
                  <div className="pt-2">
                    <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-2">
                      Intermediate Stops (Optional)
                    </label>
                    <div className="space-y-2 mb-3">
                      {intermediateStops.map(stop => (
                        <div key={stop.id} className="flex items-center justify-between p-2.5 bg-[#F7F7F2] rounded-xl border border-[#E6E9E2] text-xs">
                          <span className="font-semibold text-[#202923] flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-[#D99A43]"></span>
                            {stop.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeStop(stop.id)}
                            className="text-[#C95D54] hover:text-red-700 p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Add intermediate stop (e.g. Malumichampatti)"
                        value={newStopName}
                        onChange={(e) => setNewStopName(e.target.value)}
                        className="flex-1 px-3 py-2 rounded-xl border border-[#E6E9E2] text-xs outline-none"
                      />
                      <button
                        type="button"
                        onClick={addIntermediateStop}
                        className="px-3.5 py-2 bg-[#F7F7F2] hover:bg-[#A8BDA9]/20 border border-[#E6E9E2] rounded-xl text-xs font-bold text-[#174B3A] flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: SCHEDULE */}
            {step === 2 && (
              <div className="space-y-5 animate-in fade-in-50 duration-200">
                <div className="border-b border-[#E6E9E2] pb-3">
                  <h2 className="text-lg font-extrabold text-[#103629]">Step 2: Travel Timing</h2>
                  <p className="text-xs text-[#737D75]">Set your departure date, time, and estimated travel duration.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                      Travel Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E9E2] text-xs font-semibold outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                      Departure Time
                    </label>
                    <input
                      type="text"
                      value={departureTime}
                      onChange={(e) => setDepartureTime(e.target.value)}
                      placeholder="e.g. 5:00 PM"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E9E2] text-xs font-semibold outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                    Estimated Journey Duration
                  </label>
                  <input
                    type="text"
                    value={estimatedDuration}
                    onChange={(e) => setEstimatedDuration(e.target.value)}
                    placeholder="e.g. 45 mins"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E9E2] text-xs font-semibold outline-none"
                  />
                  <p className="text-[11px] text-[#737D75] mt-1">Allows co-passengers to coordinate connecting train or bus tickets.</p>
                </div>
              </div>
            )}

            {/* STEP 3: VEHICLE */}
            {step === 3 && (
              <div className="space-y-5 animate-in fade-in-50 duration-200">
                <div className="border-b border-[#E6E9E2] pb-3">
                  <h2 className="text-lg font-extrabold text-[#103629]">Step 3: Vehicle Information</h2>
                  <p className="text-xs text-[#737D75]">Verify the vehicle model, plate number, and number of available seats.</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-2">
                    Vehicle Type
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {(['Sedan', 'Hatchback', 'SUV', 'Electric EV', 'Motorbike'] as const).map(type => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setVehicleType(type)}
                        className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all ${
                          vehicleType === type 
                            ? 'bg-[#174B3A] text-white border-[#174B3A]' 
                            : 'bg-[#F7F7F2] text-[#202923] border-[#E6E9E2] hover:bg-[#A8BDA9]/20'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                      Vehicle Model
                    </label>
                    <input
                      type="text"
                      value={vehicleModel}
                      onChange={(e) => setVehicleModel(e.target.value)}
                      placeholder="e.g. Honda City / Nexon EV"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E9E2] text-xs font-semibold outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                      Registration Plate
                    </label>
                    <input
                      type="text"
                      value={vehiclePlate}
                      onChange={(e) => setVehiclePlate(e.target.value)}
                      placeholder="e.g. TN 38 CS 4410"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E9E2] text-xs font-semibold outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                    Available Passenger Seats: <span className="text-[#174B3A] text-sm">{totalSeats} seats</span>
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(num => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setTotalSeats(num)}
                        className={`w-10 h-10 rounded-xl font-extrabold text-xs border transition-all ${
                          totalSeats === num 
                            ? 'bg-[#174B3A] text-white border-[#174B3A]' 
                            : 'bg-[#F7F7F2] text-[#202923] border-[#E6E9E2]'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: PREFERENCES & PRICING */}
            {step === 4 && (
              <div className="space-y-5 animate-in fade-in-50 duration-200">
                <div className="border-b border-[#E6E9E2] pb-3">
                  <h2 className="text-lg font-extrabold text-[#103629]">Step 4: Fare & Passenger Preferences</h2>
                  <p className="text-xs text-[#737D75]">Set fair fuel contribution limits aligned with campus mobility regulations.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                      Fare Per Seat (₹)
                    </label>
                    <input
                      type="number"
                      value={pricePerSeat}
                      onChange={(e) => setPricePerSeat(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E9E2] text-base font-extrabold text-[#174B3A] outline-none"
                    />
                    <span className="text-[10px] text-[#737D75]">Suggested campus split for this route: ₹50 - ₹80</span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                      Max Acceptable Detour
                    </label>
                    <input
                      type="text"
                      value={estimatedDetour}
                      onChange={(e) => setEstimatedDetour(e.target.value)}
                      placeholder="e.g. +5 mins detour"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E6E9E2] text-xs font-semibold outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                    Ride Notes & Luggage Info
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E6E9E2] text-xs font-medium outline-none"
                  ></textarea>
                </div>

                <div className="p-3 bg-[#F7F7F2] rounded-xl border border-[#E6E9E2] flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#202923]">Female-Only Journey</p>
                    <p className="text-[10px] text-[#737D75]">Only verified female students can view and request seats.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={femaleOnly}
                    onChange={(e) => setFemaleOnly(e.target.checked)}
                    className="w-4 h-4 accent-[#174B3A] cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* STEP 5: REVIEW & PUBLISH */}
            {step === 5 && (
              <div className="space-y-5 animate-in fade-in-50 duration-200">
                <div className="border-b border-[#E6E9E2] pb-3">
                  <h2 className="text-lg font-extrabold text-[#103629]">Step 5: Review & Publish Journey</h2>
                  <p className="text-xs text-[#737D75]">Verify all journey specifications before making it discoverable.</p>
                </div>

                <div className="p-5 bg-[#FAFBF9] rounded-2xl border border-[#E6E9E2] space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E6E9E2]">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#174B3A] text-white">
                      {vehicleModel} ({vehicleType})
                    </span>
                    <span className="text-base font-black text-[#174B3A] tabular-nums">
                      ₹{pricePerSeat} / seat
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-extrabold text-[#202923]">{source} → {destination}</p>
                    <p className="text-[11px] text-[#737D75] mt-0.5">
                      Departing on {date} at {departureTime} ({estimatedDuration})
                    </p>
                  </div>

                  {intermediateStops.length > 0 && (
                    <div className="text-[11px] text-[#737D75]">
                      <span className="font-semibold text-[#174B3A]">Boarding Stops: </span>
                      {intermediateStops.map(s => s.name).join(', ')}
                    </div>
                  )}

                  <div className="text-xs text-[#737D75] italic bg-white p-3 rounded-xl border border-[#E6E9E2]">
                    "{notes}"
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#38866B] font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Plate {vehiclePlate} will be visible to confirmed passengers only.</span>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="mt-8 pt-4 border-t border-[#E6E9E2] flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-4 py-2 rounded-xl border border-[#E6E9E2] bg-white text-xs font-bold text-[#202923] hover:bg-[#F7F7F2] flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>
              ) : <div></div>}

              {step < 5 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="px-5 py-2.5 rounded-xl bg-[#174B3A] hover:bg-[#103629] text-white text-xs font-bold flex items-center gap-1 shadow-xs"
                >
                  Continue
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handlePublish}
                  className="px-6 py-2.5 rounded-xl bg-[#174B3A] hover:bg-[#103629] text-white text-xs font-bold flex items-center gap-1.5 shadow-md"
                >
                  <span>Publish Ride to Campus</span>
                  <Check className="w-4 h-4 text-[#D9E9A8]" />
                </button>
              )}
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
