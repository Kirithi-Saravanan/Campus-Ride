"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCampus } from '@/context/CampusContext';
import { 
  ShieldCheck, 
  Car, 
  Search, 
  PlusCircle, 
  Compass, 
  Calendar, 
  Bell, 
  User, 
  ShieldAlert, 
  Menu, 
  X,
  Repeat,
  RotateCcw
} from 'lucide-react';

export function Navigation() {
  const pathname = usePathname();
  const { currentUser, activeRole, setActiveRole, notifications, resetDemoData } = useCampus();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const isPublicPage = pathname === '/' || pathname === '/login' || pathname === '/register' || pathname === '/verify-email';
  const isAdminPage = pathname.startsWith('/admin');

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E6E9E2]">
      {/* Top Demo Utility Bar */}
      <div className="bg-[#103629] text-[#D9E9A8] px-4 py-1.5 text-xs flex items-center justify-between font-medium">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-[#D9E9A8] animate-pulse"></span>
          <span>Sri Eshwar College Pilot Environment • Coimbatore Cluster</span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={resetDemoData}
            className="flex items-center gap-1 hover:text-white transition-colors underline decoration-dotted"
            title="Reset mock state"
          >
            <RotateCcw className="w-3 h-3" />
            Reset State
          </button>
          <div className="flex items-center gap-2 bg-[#174B3A] px-2.5 py-0.5 rounded-full border border-[#A8BDA9]/30">
            <span className="text-white/80">Active Role:</span>
            <button
              onClick={() => setActiveRole('student')}
              className={`px-1.5 py-0.5 rounded ${activeRole === 'student' ? 'bg-[#D9E9A8] text-[#103629] font-bold' : 'text-white hover:text-[#D9E9A8]'}`}
            >
              Student
            </button>
            <span className="text-white/40">|</span>
            <button
              onClick={() => setActiveRole('admin')}
              className={`px-1.5 py-0.5 rounded ${activeRole === 'admin' ? 'bg-[#D9E9A8] text-[#103629] font-bold' : 'text-white hover:text-[#D9E9A8]'}`}
            >
              Admin
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-[#174B3A] text-white flex items-center justify-center font-extrabold text-lg shadow-sm group-hover:bg-[#103629] transition-colors">
              <Compass className="w-5 h-5 text-[#D9E9A8]" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-[#174B3A]">Campus<span className="text-[#202923]">Ride</span></span>
              <span className="hidden sm:inline-block ml-2 px-1.5 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded bg-[#D9E9A8] text-[#103629]">
                Verified
              </span>
            </div>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {isPublicPage ? (
              <>
                <Link href="/#how-it-works" className="px-3.5 py-2 text-sm font-medium text-[#737D75] hover:text-[#174B3A] hover:bg-[#F7F7F2] rounded-lg transition-colors">
                  How It Works
                </Link>
                <Link href="/#safety" className="px-3.5 py-2 text-sm font-medium text-[#737D75] hover:text-[#174B3A] hover:bg-[#F7F7F2] rounded-lg transition-colors">
                  Trust & Safety
                </Link>
                <Link href="/#recurring" className="px-3.5 py-2 text-sm font-medium text-[#737D75] hover:text-[#174B3A] hover:bg-[#F7F7F2] rounded-lg transition-colors">
                  Commute Planner
                </Link>
              </>
            ) : isAdminPage ? (
              <>
                <Link href="/admin" className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${pathname === '/admin' ? 'bg-[#174B3A] text-white' : 'text-[#737D75] hover:text-[#174B3A]'}`}>
                  Console
                </Link>
                <Link href="/admin/users" className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${pathname === '/admin/users' ? 'bg-[#174B3A] text-white' : 'text-[#737D75] hover:text-[#174B3A]'}`}>
                  Users
                </Link>
                <Link href="/admin/verifications" className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${pathname === '/admin/verifications' ? 'bg-[#174B3A] text-white' : 'text-[#737D75] hover:text-[#174B3A]'}`}>
                  Verifications
                </Link>
                <Link href="/admin/rides" className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${pathname === '/admin/rides' ? 'bg-[#174B3A] text-white' : 'text-[#737D75] hover:text-[#174B3A]'}`}>
                  Rides
                </Link>
                <Link href="/admin/reports" className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${pathname === '/admin/reports' ? 'bg-[#174B3A] text-white' : 'text-[#737D75] hover:text-[#174B3A]'}`}>
                  Reports
                </Link>
                <Link href="/admin/analytics" className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${pathname === '/admin/analytics' ? 'bg-[#174B3A] text-white' : 'text-[#737D75] hover:text-[#174B3A]'}`}>
                  Analytics
                </Link>
              </>
            ) : (
              <>
                <Link href="/dashboard" className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${pathname === '/dashboard' ? 'bg-[#174B3A] text-white' : 'text-[#737D75] hover:text-[#174B3A]'}`}>
                  Overview
                </Link>
                <Link href="/find-rides" className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${pathname === '/find-rides' ? 'bg-[#174B3A] text-white' : 'text-[#737D75] hover:text-[#174B3A]'}`}>
                  Find a Ride
                </Link>
                <Link href="/offer-ride" className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${pathname === '/offer-ride' ? 'bg-[#174B3A] text-white' : 'text-[#737D75] hover:text-[#174B3A]'}`}>
                  Offer a Ride
                </Link>
                <Link href="/my-rides" className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${pathname === '/my-rides' ? 'bg-[#174B3A] text-white' : 'text-[#737D75] hover:text-[#174B3A]'}`}>
                  My Rides
                </Link>
                <Link href="/my-bookings" className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${pathname === '/my-bookings' ? 'bg-[#174B3A] text-white' : 'text-[#737D75] hover:text-[#174B3A]'}`}>
                  Bookings
                </Link>
                <Link href="/requests" className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${pathname === '/requests' ? 'bg-[#174B3A] text-white' : 'text-[#737D75] hover:text-[#174B3A]'}`}>
                  Requests
                </Link>
                <Link href="/recurring-commutes" className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${pathname === '/recurring-commutes' ? 'bg-[#174B3A] text-white' : 'text-[#737D75] hover:text-[#174B3A]'}`}>
                  Commutes
                </Link>
              </>
            )}
          </nav>

          {/* Right Action Area */}
          <div className="flex items-center gap-3">
            {isPublicPage ? (
              <div className="flex items-center gap-2">
                <Link 
                  href="/login" 
                  className="px-4 py-2 text-sm font-medium text-[#174B3A] hover:bg-[#F7F7F2] rounded-lg transition-colors"
                >
                  Log In
                </Link>
                <Link 
                  href="/register" 
                  className="px-4 py-2 text-sm font-semibold bg-[#174B3A] text-white rounded-lg hover:bg-[#103629] transition-all shadow-sm"
                >
                  Join Campus
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                {/* Notifications Bell */}
                <Link 
                  href="/notifications" 
                  className="relative p-2 text-[#737D75] hover:text-[#174B3A] hover:bg-[#F7F7F2] rounded-lg transition-colors"
                  title="Notifications"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#C95D54] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </Link>

                {/* Profile pill */}
                <Link 
                  href="/profile" 
                  className="flex items-center gap-2.5 pl-2 pr-3 py-1 rounded-full border border-[#E6E9E2] hover:border-[#A8BDA9] transition-colors bg-white shadow-2xs"
                >
                  <img 
                    src={currentUser.avatar} 
                    alt={currentUser.name} 
                    className="w-7 h-7 rounded-full object-cover border border-[#E6E9E2]"
                  />
                  <div className="hidden lg:block text-left text-xs leading-tight">
                    <p className="font-semibold text-[#202923]">{currentUser.name}</p>
                    <p className="text-[10px] text-[#737D75] flex items-center gap-1">
                      <ShieldCheck className="w-2.5 h-2.5 text-[#38866B]" />
                      SECE Verified
                    </p>
                  </div>
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#737D75] hover:text-[#202923]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E6E9E2] bg-white px-4 pt-3 pb-6 space-y-2">
          {isPublicPage ? (
            <>
              <Link href="/#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm font-medium text-[#202923] rounded-lg">How It Works</Link>
              <Link href="/#safety" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm font-medium text-[#202923] rounded-lg">Trust & Safety</Link>
              <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm font-medium text-[#174B3A] rounded-lg">Log In</Link>
              <Link href="/register" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm font-bold bg-[#174B3A] text-white rounded-lg text-center">Join with College ID</Link>
            </>
          ) : (
            <>
              <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm font-medium rounded-lg">Dashboard</Link>
              <Link href="/find-rides" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm font-medium rounded-lg">Find a Ride</Link>
              <Link href="/offer-ride" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm font-medium rounded-lg">Offer a Ride</Link>
              <Link href="/my-rides" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm font-medium rounded-lg">My Rides</Link>
              <Link href="/my-bookings" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm font-medium rounded-lg">My Bookings</Link>
              <Link href="/requests" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm font-medium rounded-lg">Booking Requests</Link>
              <Link href="/recurring-commutes" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm font-medium rounded-lg">Recurring Commutes</Link>
              <Link href="/profile" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm font-medium rounded-lg">My Profile</Link>
              {activeRole === 'admin' && (
                <div className="pt-2 border-t border-[#E6E9E2]">
                  <p className="text-xs font-bold text-[#737D75] px-3 pb-1">ADMIN CONSOLE</p>
                  <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm text-[#174B3A]">Admin Overview</Link>
                  <Link href="/admin/users" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm text-[#174B3A]">User Management</Link>
                  <Link href="/admin/verifications" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm text-[#174B3A]">Driver Verification</Link>
                  <Link href="/admin/reports" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 text-sm text-[#174B3A]">Reports & Flags</Link>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </header>
  );
}
