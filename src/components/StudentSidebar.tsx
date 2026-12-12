"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCampus } from '@/context/CampusContext';
import { 
  LayoutDashboard, 
  Search, 
  PlusCircle, 
  Car, 
  BookmarkCheck, 
  Inbox, 
  Repeat, 
  Star, 
  UserCheck, 
  Bell, 
  ShieldCheck,
  Shield,
  LogOut
} from 'lucide-react';

export function StudentSidebar() {
  const pathname = usePathname();
  const { currentUser, bookings, notifications } = useCampus();

  const pendingRequestsCount = bookings.filter(b => b.status === 'pending').length;
  const unreadNotifs = notifications.filter(n => !n.read).length;

  const navLinks = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Find a Ride', href: '/find-rides', icon: Search },
    { name: 'Offer a Ride', href: '/offer-ride', icon: PlusCircle },
    { name: 'My Rides', href: '/my-rides', icon: Car },
    { name: 'My Bookings', href: '/my-bookings', icon: BookmarkCheck },
    { name: 'Requests', href: '/requests', icon: Inbox, badge: pendingRequestsCount > 0 ? pendingRequestsCount : undefined },
    { name: 'Recurring Commutes', href: '/recurring-commutes', icon: Repeat },
    { name: 'Reviews', href: '/reviews', icon: Star },
    { name: 'Profile & Trust', href: '/profile', icon: UserCheck },
    { name: 'Notifications', href: '/notifications', icon: Bell, badge: unreadNotifs > 0 ? unreadNotifs : undefined },
  ];

  return (
    <aside className="w-64 bg-white border-r border-[#E6E9E2] flex flex-col justify-between h-[calc(100vh-65px)] sticky top-[65px] shrink-0 hidden md:flex">
      <div className="p-4 space-y-6">
        {/* User Mini Profile Header in Sidebar */}
        <div className="p-3 bg-[#F7F7F2] rounded-2xl border border-[#E6E9E2] flex items-center gap-3">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-10 h-10 rounded-xl object-cover border border-[#E6E9E2]"
          />
          <div className="overflow-hidden">
            <p className="font-bold text-xs text-[#202923] truncate">{currentUser.name}</p>
            <p className="text-[10px] text-[#737D75] truncate">{currentUser.department}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38866B]"></span>
              <span className="text-[9px] font-bold text-[#38866B] uppercase">SECE Verified</span>
            </div>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="space-y-1">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-[#174B3A] text-white shadow-xs'
                    : 'text-[#737D75] hover:text-[#202923] hover:bg-[#F7F7F2]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#D9E9A8]' : 'text-[#737D75]'}`} />
                  <span>{item.name}</span>
                </div>
                {item.badge !== undefined && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-[#D9E9A8] text-[#103629]' : 'bg-[#C95D54] text-white'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Safety & SOS Quick Footer */}
      <div className="p-4 border-t border-[#E6E9E2] space-y-2">
        <div className="p-3 bg-[#103629]/5 rounded-xl border border-[#174B3A]/10">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#174B3A]">
            <Shield className="w-3.5 h-3.5" />
            <span>Campus Security Desk</span>
          </div>
          <p className="text-[10px] text-[#737D75] mt-1 leading-snug">
            24/7 Gate Dispatch: +91 94420 55110
          </p>
        </div>
        <Link 
          href="/login" 
          className="flex items-center gap-2 px-3 py-2 text-xs text-[#737D75] hover:text-[#C95D54] rounded-lg transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Switch Account</span>
        </Link>
      </div>
    </aside>
  );
}
