"use client";

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCampus } from '@/context/CampusContext';
import { Mail, CheckCircle2, ShieldCheck, ArrowRight, RotateCw } from 'lucide-react';

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get('email') || 'kavin.r@sece.ac.in';
  const { showToast, updateCurrentUserProfile } = useCampus();

  const [otp, setOtp] = useState(['5', '2', '8', '', '', '']);
  const [verifying, setVerifying] = useState(false);
  const [verifiedSuccess, setVerifiedSuccess] = useState(false);

  const handleOtpChange = (index: number, val: string) => {
    if (val.length > 1) val = val[0];
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);

    // Auto-advance focus
    if (val && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setVerifying(true);

    setTimeout(() => {
      setVerifying(false);
      setVerifiedSuccess(true);
      updateCurrentUserProfile({ isStudentVerified: true });
      showToast('College Email Verified', 'Your student status is confirmed. Welcome to CampusRide!', 'success');
      setTimeout(() => {
        router.push('/dashboard');
      }, 1200);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F7F7F2] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#E6E9E2] p-8 shadow-xl text-center space-y-6">
        
        <div className="w-16 h-16 rounded-2xl bg-[#174B3A]/10 text-[#174B3A] flex items-center justify-center mx-auto">
          {verifiedSuccess ? (
            <CheckCircle2 className="w-8 h-8 text-[#38866B] animate-bounce" />
          ) : (
            <Mail className="w-8 h-8" />
          )}
        </div>

        <div>
          <h1 className="text-2xl font-extrabold text-[#103629]">
            {verifiedSuccess ? 'Email Confirmed!' : 'Verify College Email'}
          </h1>
          <p className="text-sm text-[#737D75] mt-2 leading-relaxed">
            {verifiedSuccess ? (
              'Your institutional enrollment is confirmed. Redirecting to your dashboard...'
            ) : (
              <>
                We sent a 6-digit campus verification code to <br />
                <span className="font-semibold text-[#202923]">{emailParam}</span>
              </>
            )}
          </p>
        </div>

        {!verifiedSuccess && (
          <form onSubmit={handleVerify} className="space-y-6">
            <div className="flex justify-center gap-2">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  id={`otp-${idx}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  className="w-11 h-12 text-center text-xl font-extrabold rounded-xl border border-[#E6E9E2] focus:border-[#174B3A] focus:ring-2 focus:ring-[#174B3A]/10 outline-none tabular-nums"
                />
              ))}
            </div>

            <button
              type="submit"
              disabled={verifying}
              className="w-full py-3 rounded-xl bg-[#174B3A] hover:bg-[#103629] text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2"
            >
              {verifying ? (
                <>
                  <RotateCw className="w-4 h-4 animate-spin" />
                  <span>Validating OTP...</span>
                </>
              ) : (
                <>
                  <span>Confirm Student ID</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

        <div className="pt-2 border-t border-[#E6E9E2] flex items-center justify-between text-xs text-[#737D75]">
          <span>Didn't receive code?</span>
          <button 
            type="button" 
            onClick={() => showToast('Code Resent', 'A new verification pin was generated.', 'info')}
            className="font-bold text-[#174B3A] hover:underline"
          >
            Resend Code
          </button>
        </div>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F7F2] flex items-center justify-center">Loading verification...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
