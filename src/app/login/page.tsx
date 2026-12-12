"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCampus } from '@/context/CampusContext';
import { Compass, ShieldCheck, Eye, EyeOff, ArrowRight, Lock, Mail, Building2 } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { setActiveRole, showToast } = useCampus();
  const [email, setEmail] = useState('kavin.r@sece.ac.in');
  const [password, setPassword] = useState('CampusRide@2026');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [roleSelect, setRoleSelect] = useState<'student' | 'admin'>('student');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setActiveRole(roleSelect);
      showToast('Welcome back!', `Logged in as ${roleSelect === 'admin' ? 'Campus Administrator' : 'Kavin Raj'}.`, 'success');
      if (roleSelect === 'admin') {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
    }, 600);
  };

  const handleQuickDemoFill = (type: 'student' | 'driver' | 'admin') => {
    if (type === 'admin') {
      setEmail('admin.security@sece.ac.in');
      setPassword('AdminPass@2026');
      setRoleSelect('admin');
    } else {
      setEmail('kavin.r@sece.ac.in');
      setPassword('StudentPass@2026');
      setRoleSelect('student');
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F2] flex flex-col justify-center">
      <div className="w-full max-w-5xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Split Screen Card Layout */}
        <div className="bg-white rounded-3xl border border-[#E6E9E2] shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
          
          {/* Left Visual Branding Panel */}
          <div className="lg:col-span-5 bg-[#174B3A] p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
            {/* Background geometric accents */}
            <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#103629]/60 pointer-events-none"></div>
            <div className="absolute -left-12 -bottom-12 w-48 h-48 rounded-full bg-[#A8BDA9]/20 pointer-events-none"></div>

            <div className="relative z-10">
              <Link href="/" className="inline-flex items-center gap-2 mb-8">
                <div className="w-9 h-9 rounded-xl bg-white text-[#174B3A] flex items-center justify-center font-black">
                  <Compass className="w-5 h-5 text-[#174B3A]" />
                </div>
                <span className="font-extrabold text-xl text-white tracking-tight">CampusRide</span>
              </Link>

              <div className="space-y-4">
                <span className="inline-block px-3 py-1 bg-[#D9E9A8] text-[#103629] text-xs font-bold rounded-full">
                  Institutional SSO Ready
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  Your campus network for safe shared commutes.
                </h2>
                <p className="text-white/80 text-sm leading-relaxed">
                  Log in with your university credentials to coordinate trips, discover verified student drivers, and manage bookings.
                </p>
              </div>
            </div>

            <div className="relative z-10 pt-8 border-t border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#D9E9A8]">
                <ShieldCheck className="w-4 h-4" />
                <span>Sri Eshwar College of Engineering Pilot</span>
              </div>
              <p className="text-[11px] text-white/60">
                Restricted to verified students, faculty, and authorized transport personnel.
              </p>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
            <div className="max-w-md w-full mx-auto space-y-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#103629]">Sign in to CampusRide</h1>
                <p className="text-sm text-[#737D75] mt-1">
                  New student?{' '}
                  <Link href="/register" className="font-semibold text-[#174B3A] hover:underline">
                    Create an account
                  </Link>
                </p>
              </div>

              {/* Quick Demo Role Chips */}
              <div className="p-3 bg-[#F7F7F2] rounded-xl border border-[#E6E9E2]">
                <p className="text-xs font-bold text-[#737D75] mb-2 uppercase tracking-wider">Demo Account Presets:</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickDemoFill('student')}
                    className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-semibold border transition-all ${
                      roleSelect === 'student' 
                        ? 'bg-[#174B3A] text-white border-[#174B3A]' 
                        : 'bg-white text-[#202923] border-[#E6E9E2] hover:bg-[#A8BDA9]/10'
                    }`}
                  >
                    Student / Driver (Kavin)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemoFill('admin')}
                    className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-semibold border transition-all ${
                      roleSelect === 'admin' 
                        ? 'bg-[#174B3A] text-white border-[#174B3A]' 
                        : 'bg-white text-[#202923] border-[#E6E9E2] hover:bg-[#A8BDA9]/10'
                    }`}
                  >
                    Campus Admin
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1.5">
                    College Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#737D75] absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="username@sece.ac.in"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E6E9E2] focus:border-[#174B3A] focus:ring-2 focus:ring-[#174B3A]/10 text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-[#202923] uppercase tracking-wider">
                      Password
                    </label>
                    <span className="text-xs text-[#737D75] hover:text-[#174B3A] cursor-pointer">
                      Forgot password?
                    </span>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#737D75] absolute left-3.5 top-3.5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[#E6E9E2] focus:border-[#174B3A] focus:ring-2 focus:ring-[#174B3A]/10 text-sm outline-none transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3 text-[#737D75] hover:text-[#202923]"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-[#174B3A] hover:bg-[#103629] text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-75"
                >
                  {loading ? (
                    <span>Authenticating...</span>
                  ) : (
                    <>
                      <span>Enter Platform</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="text-center pt-2">
                <Link href="/" className="text-xs text-[#737D75] hover:text-[#174B3A]">
                  ← Back to CampusRide Homepage
                </Link>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
