"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCampus } from '@/context/CampusContext';
import { Compass, ShieldCheck, Eye, EyeOff, ArrowRight, User, Mail, Phone, Lock, Building, CheckCircle2 } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const { showToast, updateCurrentUserProfile } = useCampus();

  const [formData, setFormData] = useState({
    fullName: '',
    collegeEmail: '',
    phoneNumber: '',
    institution: 'Sri Eshwar College of Engineering',
    password: '',
    confirmPassword: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Password strength calculation
  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { level: 0, label: 'Empty', color: 'bg-neutral-200' };
    if (pwd.length < 6) return { level: 1, label: 'Weak', color: 'bg-[#C95D54]' };
    if (pwd.length < 10) return { level: 2, label: 'Moderate', color: 'bg-[#D99A43]' };
    return { level: 3, label: 'Strong', color: 'bg-[#38866B]' };
  };

  const strength = getPasswordStrength(formData.password);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.collegeEmail.endsWith('.ac.in') && !formData.collegeEmail.endsWith('.edu')) {
      setErrorMsg('Please enter a valid accredited college email domain (e.g. .ac.in or .edu).');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      updateCurrentUserProfile({
        name: formData.fullName,
        email: formData.collegeEmail,
        phone: formData.phoneNumber,
        college: formData.institution
      });
      showToast('Registration Initiated', 'Please verify your college email address.', 'success');
      router.push(`/verify-email?email=${encodeURIComponent(formData.collegeEmail)}`);
    }, 700);
  };

  return (
    <div className="min-h-screen bg-[#F7F7F2] flex flex-col justify-center py-10">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-3xl border border-[#E6E9E2] shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
          
          {/* Left Visual Branding Panel */}
          <div className="lg:col-span-5 bg-[#174B3A] p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <Link href="/" className="inline-flex items-center gap-2 mb-8">
                <div className="w-9 h-9 rounded-xl bg-white text-[#174B3A] flex items-center justify-center font-black">
                  <Compass className="w-5 h-5 text-[#174B3A]" />
                </div>
                <span className="font-extrabold text-xl text-white tracking-tight">CampusRide</span>
              </Link>

              <div className="space-y-4">
                <span className="inline-block px-3 py-1 bg-[#D9E9A8] text-[#103629] text-xs font-bold rounded-full">
                  Verified Students Only
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  Join your campus travel network.
                </h2>
                <p className="text-white/80 text-sm leading-relaxed">
                  Every user is validated using their student institutional domain and government identity, keeping rides safe and trusted.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-2.5 text-xs text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-[#D9E9A8]" />
                  <span>Split daily travel costs fairly</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-[#D9E9A8]" />
                  <span>Offer seats on your car or two-wheeler</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-white/90">
                  <CheckCircle2 className="w-4 h-4 text-[#D9E9A8]" />
                  <span>Direct emergency contacts & ride tracking</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-6 border-t border-white/10 text-xs text-white/70">
              By registering, you commit to campus transport safety guidelines.
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
            <div className="max-w-md w-full mx-auto space-y-5">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#103629]">Create Student Profile</h1>
                <p className="text-sm text-[#737D75] mt-1">
                  Already registered?{' '}
                  <Link href="/login" className="font-semibold text-[#174B3A] hover:underline">
                    Sign in here
                  </Link>
                </p>
              </div>

              {errorMsg && (
                <div className="p-3 bg-red-50 border border-red-200 text-xs text-[#C95D54] rounded-xl font-medium">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#737D75] absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Kavin Raj"
                      className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#E6E9E2] text-sm focus:border-[#174B3A] focus:ring-2 focus:ring-[#174B3A]/10 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                    College Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#737D75] absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      value={formData.collegeEmail}
                      onChange={(e) => setFormData({ ...formData, collegeEmail: e.target.value })}
                      placeholder="name.dept@sece.ac.in"
                      className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#E6E9E2] text-sm focus:border-[#174B3A] focus:ring-2 focus:ring-[#174B3A]/10 outline-none"
                    />
                  </div>
                  <span className="text-[11px] text-[#737D75]">Requires institutional (.ac.in or .edu) domain</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#737D75] absolute left-3.5 top-3" />
                      <input
                        type="tel"
                        required
                        value={formData.phoneNumber}
                        onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                        placeholder="+91 98421 ..."
                        className="w-full pl-10 pr-3 py-2 rounded-xl border border-[#E6E9E2] text-sm focus:border-[#174B3A] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                      Campus
                    </label>
                    <select
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-[#E6E9E2] text-xs font-medium focus:border-[#174B3A] outline-none bg-white"
                    >
                      <option value="Sri Eshwar College of Engineering">Sri Eshwar College of Eng.</option>
                      <option value="PSG College of Technology">PSG College of Tech</option>
                      <option value="Coimbatore Institute of Technology">CIT Coimbatore</option>
                    </select>
                  </div>
                </div>

                {/* Password & Confirm */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        placeholder="••••••••"
                        className="w-full px-3 py-2 rounded-xl border border-[#E6E9E2] text-sm focus:border-[#174B3A] outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                      Confirm
                    </label>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      placeholder="••••••••"
                      className="w-full px-3 py-2 rounded-xl border border-[#E6E9E2] text-sm focus:border-[#174B3A] outline-none"
                    />
                  </div>
                </div>

                {/* Password strength meter */}
                {formData.password && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-[#737D75]">Password Strength:</span>
                      <span className="font-bold">{strength.label}</span>
                    </div>
                    <div className="w-full bg-[#E6E9E2] h-1.5 rounded-full overflow-hidden flex">
                      <div className={`h-full ${strength.color}`} style={{ width: `${(strength.level / 3) * 100}%` }}></div>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-[#174B3A] hover:bg-[#103629] text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 pt-2 disabled:opacity-75"
                >
                  {loading ? (
                    <span>Creating your profile...</span>
                  ) : (
                    <>
                      <span>Proceed to Verification</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
