"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useCampus } from '@/context/CampusContext';
import { Navigation } from '@/components/Navigation';
import { StudentSidebar } from '@/components/StudentSidebar';
import { 
  Bell, 
  CheckCheck, 
  Car, 
  BookmarkCheck, 
  ShieldCheck, 
  Repeat, 
  AlertCircle,
  ArrowRight
} from 'lucide-react';

export default function NotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useCampus();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filtered = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    return true;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'booking_request':
        return <Car className="w-4 h-4 text-[#174B3A]" />;
      case 'booking_approved':
        return <BookmarkCheck className="w-4 h-4 text-[#38866B]" />;
      case 'verification_update':
        return <ShieldCheck className="w-4 h-4 text-[#38866B]" />;
      case 'route_match':
        return <Repeat className="w-4 h-4 text-[#D99A43]" />;
      default:
        return <Bell className="w-4 h-4 text-[#737D75]" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <StudentSidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#103629]">Notification Centre</h1>
              <p className="text-xs text-[#737D75]">Updates on your journey requests, driver confirmations, and campus route alerts.</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#174B3A] hover:bg-[#F7F7F2] rounded-xl transition-colors"
              >
                <CheckCheck className="w-4 h-4" />
                Mark all as read
              </button>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                filter === 'all'
                  ? 'bg-[#174B3A] text-white shadow-xs'
                  : 'bg-white text-[#737D75] border border-[#E6E9E2]'
              }`}
            >
              All Notifications ({notifications.length})
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                filter === 'unread'
                  ? 'bg-[#174B3A] text-white shadow-xs'
                  : 'bg-white text-[#737D75] border border-[#E6E9E2]'
              }`}
            >
              Unread Only ({notifications.filter(n => !n.read).length})
            </button>
          </div>

          {/* Notification List */}
          <div className="space-y-3">
            {filtered.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#E6E9E2] p-12 text-center space-y-2">
                <Bell className="w-10 h-10 text-neutral-300 mx-auto" />
                <h3 className="font-bold text-base text-[#103629]">No notifications</h3>
                <p className="text-xs text-[#737D75]">You are completely caught up on your travel updates.</p>
              </div>
            ) : (
              filtered.map(notif => (
                <div
                  key={notif.id}
                  onClick={() => markNotificationRead(notif.id)}
                  className={`cursor-pointer p-4 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                    notif.read ? 'bg-white border-[#E6E9E2]' : 'bg-[#FAFBF9] border-[#174B3A]/40 ring-1 ring-[#174B3A]/10 shadow-2xs'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#F7F7F2] border border-[#E6E9E2] flex items-center justify-center shrink-0 mt-0.5">
                      {getIcon(notif.type)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className={`text-xs ${notif.read ? 'font-semibold text-[#202923]' : 'font-extrabold text-[#103629]'}`}>
                          {notif.title}
                        </p>
                        {!notif.read && (
                          <span className="w-2 h-2 rounded-full bg-[#174B3A]"></span>
                        )}
                      </div>
                      <p className="text-xs text-[#737D75] mt-0.5 leading-relaxed">{notif.message}</p>
                      <span className="text-[10px] text-neutral-400 mt-1 block">{notif.timestamp}</span>
                    </div>
                  </div>

                  {notif.relatedRideId && (
                    <Link
                      href={`/rides/${notif.relatedRideId}`}
                      className="px-3 py-1 bg-white border border-[#E6E9E2] hover:border-[#174B3A] text-xs font-bold text-[#174B3A] rounded-lg shrink-0"
                    >
                      View
                    </Link>
                  )}
                </div>
              ))
            )}
          </div>

        </main>
      </div>
    </div>
  );
}
