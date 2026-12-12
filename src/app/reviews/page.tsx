"use client";

import React, { useState } from 'react';
import { useCampus } from '@/context/CampusContext';
import { Navigation } from '@/components/Navigation';
import { StudentSidebar } from '@/components/StudentSidebar';
import { Star, ShieldCheck, ThumbsUp, MessageSquare, Award } from 'lucide-react';

export default function ReviewsPage() {
  const { reviews, currentUser, addReview } = useCampus();
  const [filterTag, setFilterTag] = useState<'All' | 'Driver' | 'Passenger'>('All');

  const filtered = reviews.filter(r => {
    if (filterTag === 'All') return true;
    return r.tag === filterTag;
  });

  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <StudentSidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#103629]">Ratings & Community Trust</h1>
              <p className="text-xs text-[#737D75]">Peer endorsements from students you have shared rides with across campus routes.</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-2xl font-black text-[#174B3A] tabular-nums">{currentUser.rating} ★</p>
                <p className="text-[10px] text-[#737D75]">{currentUser.totalRatingsCount} verified ratings</p>
              </div>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2">
            {(['All', 'Driver', 'Passenger'] as const).map(tag => (
              <button
                key={tag}
                onClick={() => setFilterTag(tag)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  filterTag === tag
                    ? 'bg-[#174B3A] text-white shadow-xs'
                    : 'bg-white text-[#737D75] border border-[#E6E9E2] hover:bg-[#F7F7F2]'
                }`}
              >
                {tag} Reviews
              </button>
            ))}
          </div>

          {/* Reviews List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map(rev => (
              <div key={rev.id} className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs space-y-3">
                <div className="flex items-start justify-between pb-2 border-b border-[#E6E9E2]">
                  <div className="flex items-center gap-3">
                    <img
                      src={rev.fromUserAvatar}
                      alt={rev.fromUserName}
                      className="w-10 h-10 rounded-xl object-cover border border-[#E6E9E2]"
                    />
                    <div>
                      <p className="text-xs font-bold text-[#202923]">{rev.fromUserName}</p>
                      <p className="text-[10px] text-[#737D75]">{rev.createdAt} • Role: {rev.tag}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                    <span>{rev.rating}.0</span>
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                  </div>
                </div>

                <p className="text-xs text-[#737D75] leading-relaxed italic">
                  "{rev.comment}"
                </p>

                <div className="pt-2 flex items-center justify-between text-[11px] text-[#38866B] font-semibold">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified Sri Eshwar Peer
                  </span>
                </div>
              </div>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
}
