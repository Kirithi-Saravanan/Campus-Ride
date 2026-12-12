"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  ShieldCheck, 
  Car, 
  FileWarning, 
  BarChart3, 
  ArrowLeft 
} from 'lucide-react';

export function AdminSidebar() {
  const pathname = usePathname();

  const links = [
    { name: 'Admin Console', href: '/admin', icon: LayoutDashboard },
    { name: 'User Directory', href: '/admin/users', icon: Users },
    { name: 'Driver Verifications', href: '/admin/verifications', icon: ShieldCheck },
    { name: 'Ride Registry', href: '/admin/rides', icon: Car },
    { name: 'Discipline & Reports', href: '/admin/reports', icon: FileWarning },
    { name: 'Mobility Analytics', href: '/admin/analytics', icon: BarChart3 },
  ];

  return (
    <aside className="w-64 bg-[#103629] text-white flex flex-col justify-between h-[calc(100vh-65px)] sticky top-[65px] shrink-0 hidden md:flex border-r border-[#174B3A]">
      <div className="p-4 space-y-6">
        <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
          <p className="text-[10px] font-bold tracking-wider uppercase text-[#D9E9A8]">College Operations</p>
          <p className="font-extrabold text-sm text-white mt-0.5">Sri Eshwar Campus</p>
          <p className="text-[11px] text-white/60">Transport Safety Desk</p>
        </div>

        <nav className="space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-[#174B3A] text-[#D9E9A8] font-bold border border-[#A8BDA9]/20'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#D9E9A8]' : 'text-white/60'}`} />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-white/10">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-xs text-white/70 hover:text-[#D9E9A8] font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Student View</span>
        </Link>
      </div>
    </aside>
  );
}
