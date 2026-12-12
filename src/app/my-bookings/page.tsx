"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useCampus } from '@/context/CampusContext';
import { Navigation } from '@/components/Navigation';
import { StudentSidebar } from '@/components/StudentSidebar';
import { BookmarkCheck, Clock, MapPin, ShieldCheck, Search, Star, AlertCircle } from 'lucide-react';

export default function MyBookingsPage() {
  const { currentUser, bookings, rides, cancelBooking, addReview } = useCampus();
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'completed' | 'cancelled'>('all');
  
  // Review modal state
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [targetRideId, setTargetRideId] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const myBookings = bookings.filter(b => b.passengerId === currentUser.id);

  const filtered = myBookings.filter(b => {
    if (activeTab === 'all') return true;
    return b.status === activeTab;
  });

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addReview('usr_driver', reviewRating, reviewComment, 'Driver');
    setReviewModalOpen(false);
    setReviewComment('');
  };

  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <StudentSidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#103629]">My Seat Bookings</h1>
              <p className="text-xs text-[#737D75]">All rides you have requested or confirmed as a passenger.</p>
            </div>

            <Link
              href="/find-rides"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#174B3A] text-white text-xs font-bold hover:bg-[#103629] transition-all shrink-0"
            >
              <Search className="w-4 h-4 text-[#D9E9A8]" />
              Find More Rides
            </Link>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2">
            {[
              { id: 'all', label: 'All Bookings' },
              { id: 'pending', label: 'Pending Review' },
              { id: 'approved', label: 'Approved & Active' },
              { id: 'cancelled', label: 'Cancelled' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#174B3A] text-white shadow-xs'
                    : 'bg-white text-[#737D75] border border-[#E6E9E2] hover:bg-[#F7F7F2]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Bookings Feed */}
          <div className="space-y-4">
            {filtered.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#E6E9E2] p-12 text-center space-y-3">
                <BookmarkCheck className="w-10 h-10 text-neutral-300 mx-auto" />
                <h3 className="font-bold text-base text-[#103629]">No bookings in this view</h3>
                <p className="text-xs text-[#737D75]">Need a ride to Coimbatore, Pollachi or campus?</p>
                <Link
                  href="/find-rides"
                  className="inline-block px-4 py-2 bg-[#174B3A] text-white text-xs font-bold rounded-xl mt-2"
                >
                  Explore Corridor Departures
                </Link>
              </div>
            ) : (
              filtered.map(booking => {
                const ride = rides.find(r => r.id === booking.rideId);

                return (
                  <div key={booking.id} className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#E6E9E2] gap-2">
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          booking.status === 'approved' ? 'bg-[#38866B]/15 text-[#38866B]' :
                          booking.status === 'pending' ? 'bg-amber-100 text-[#D99A43]' :
                          'bg-red-100 text-[#C95D54]'
                        }`}>
                          {booking.status}
                        </span>
                        <span className="text-xs font-semibold text-[#737D75]">Requested: {booking.requestedAt}</span>
                      </div>

                      <span className="text-sm font-black text-[#174B3A] tabular-nums">
                        ₹{booking.fareCalculated} ({booking.seatsBooked} Seat)
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-extrabold text-[#202923] flex items-center gap-1.5">
                          <span>{booking.pickupLocation}</span>
                          <span className="text-[#737D75]">→</span>
                          <span>{booking.dropLocation}</span>
                        </p>
                        <p className="text-xs text-[#737D75] mt-1">
                          Departure: <span className="font-semibold text-[#202923]">{ride?.departureTime || '5:00 PM'}</span>
                        </p>
                        {booking.messageToDriver && (
                          <p className="text-[11px] text-[#737D75] mt-1 italic">
                            "{booking.messageToDriver}"
                          </p>
                        )}
                      </div>

                      <div className="p-3 bg-[#F7F7F2] rounded-2xl border border-[#E6E9E2] flex items-center justify-between text-xs">
                        <div className="flex items-center gap-3">
                          <img
                            src={ride?.driverAvatar || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&q=80'}
                            className="w-10 h-10 rounded-xl object-cover"
                            alt=""
                          />
                          <div>
                            <p className="font-bold text-[#202923]">{ride?.driverName || 'Arun Prasath'}</p>
                            <p className="text-[10px] text-[#737D75]">{ride?.vehicleModel} ({ride?.vehiclePlate})</p>
                          </div>
                        </div>

                        <Link
                          href={`/rides/${booking.rideId}`}
                          className="px-3 py-1.5 bg-white border border-[#E6E9E2] hover:border-[#174B3A] rounded-xl text-xs font-bold text-[#174B3A]"
                        >
                          Trip Info
                        </Link>
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="pt-3 border-t border-[#E6E9E2] flex items-center justify-between text-xs">
                      {booking.status === 'approved' && (
                        <button
                          onClick={() => {
                            setTargetRideId(booking.rideId);
                            setReviewModalOpen(true);
                          }}
                          className="inline-flex items-center gap-1 text-[#174B3A] font-bold hover:underline"
                        >
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                          Rate Driver Experience
                        </button>
                      )}

                      {booking.status !== 'cancelled' && (
                        <button
                          onClick={() => cancelBooking(booking.id)}
                          className="text-[#C95D54] hover:underline font-bold ml-auto"
                        >
                          Cancel Reservation
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Simple Peer Review Modal */}
          {reviewModalOpen && (
            <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-[#E6E9E2] shadow-xl space-y-4">
                <h3 className="font-extrabold text-base text-[#103629]">Rate Your Campus Ride</h3>
                <p className="text-xs text-[#737D75]">Your review helps maintain safety and trust across the college network.</p>

                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#202923] mb-1">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className={`text-2xl ${star <= reviewRating ? 'text-amber-500' : 'text-neutral-300'}`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#202923] mb-1">Feedback Comment</label>
                    <textarea
                      rows={3}
                      required
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder="Punctuality, smooth driving, safe drop-off..."
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#E6E9E2] outline-none"
                    ></textarea>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setReviewModalOpen(false)}
                      className="px-4 py-2 rounded-xl text-xs font-bold text-[#737D75] hover:bg-[#F7F7F2]"
                    >
                      Dismiss
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-[#174B3A] text-white text-xs font-bold hover:bg-[#103629]"
                    >
                      Submit Review
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
