"use client";

import React, { useState } from 'react';
import { useCampus } from '@/context/CampusContext';
import { Navigation } from '@/components/Navigation';
import { StudentSidebar } from '@/components/StudentSidebar';
import { 
  ShieldCheck, 
  Car, 
  Upload, 
  FileText, 
  AlertTriangle, 
  CheckCircle2, 
  User, 
  Phone, 
  Mail, 
  ShieldAlert,
  Clock
} from 'lucide-react';

export default function ProfilePage() {
  const { currentUser, submitDriverVerification, submitSafetyReport } = useCampus();

  const [licenseInput, setLicenseInput] = useState(currentUser.driverDocuments?.licenseNumber || '');
  const [rcInput, setRcInput] = useState(currentUser.driverDocuments?.vehicleRegNumber || '');
  const [docSubmitted, setDocSubmitted] = useState(currentUser.driverVerificationStatus === 'approved');

  // Safety report modal
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportUser, setReportUser] = useState('');
  const [reportCategory, setReportCategory] = useState<'Unsafe Driving' | 'Inappropriate Conduct' | 'No-Show' | 'Fare Dispute' | 'Other'>('Unsafe Driving');
  const [reportDesc, setReportDesc] = useState('');

  const handleDriverVerify = (e: React.FormEvent) => {
    e.preventDefault();
    submitDriverVerification(licenseInput, rcInput);
    setDocSubmitted(true);
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitSafetyReport('usr_target', reportUser, reportCategory, reportDesc);
    setReportModalOpen(false);
    setReportUser('');
    setReportDesc('');
  };

  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <StudentSidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#103629]">Student Profile & Verification</h1>
              <p className="text-xs text-[#737D75]">Manage institutional enrollment credentials, driver documentation, and emergency contacts.</p>
            </div>

            <button
              onClick={() => setReportModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-red-200 text-[#C95D54] hover:bg-red-50 text-xs font-bold transition-colors shrink-0"
            >
              <ShieldAlert className="w-4 h-4" />
              File Safety / Incident Report
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Student ID Card Visual Profile (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* College Smart Badge */}
              <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E9E2]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#737D75]">Institutional ID Card</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#38866B]/15 text-[#38866B] text-[10px] font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified Active
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-16 h-16 rounded-2xl object-cover border border-[#E6E9E2]"
                  />
                  <div>
                    <h2 className="text-base font-extrabold text-[#103629]">{currentUser.name}</h2>
                    <p className="text-xs text-[#737D75]">{currentUser.department}</p>
                    <p className="text-[11px] font-semibold text-[#174B3A]">Class of {currentUser.batchYear}</p>
                  </div>
                </div>

                <div className="p-3 bg-[#F7F7F2] rounded-2xl border border-[#E6E9E2] space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#737D75]">College:</span>
                    <span className="font-semibold text-[#202923] text-right">{currentUser.college}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#737D75]">Email:</span>
                    <span className="font-semibold text-[#202923]">{currentUser.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#737D75]">Phone:</span>
                    <span className="font-semibold text-[#202923]">{currentUser.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#737D75]">Member Since:</span>
                    <span className="font-semibold text-[#202923]">{currentUser.memberSince}</span>
                  </div>
                </div>

                {/* Emergency Contact */}
                <div className="pt-2">
                  <p className="text-xs font-bold text-[#103629] mb-1.5 uppercase tracking-wider">Designated Emergency Contact</p>
                  <div className="p-3 bg-red-50/50 rounded-xl border border-red-100 text-xs">
                    <p className="font-bold text-[#202923]">{currentUser.emergencyContact.name}</p>
                    <p className="text-[#737D75] mt-0.5">{currentUser.emergencyContact.relationship} • {currentUser.emergencyContact.phone}</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Driver Verification Form (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 sm:p-8 shadow-xs space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E9E2]">
                  <div>
                    <h2 className="text-base font-extrabold text-[#103629]">Driver & Vehicle Verification</h2>
                    <p className="text-xs text-[#737D75]">Required before offering rides with student passengers.</p>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                    currentUser.driverVerificationStatus === 'approved' ? 'bg-[#38866B]/15 text-[#38866B]' :
                    currentUser.driverVerificationStatus === 'pending' ? 'bg-amber-100 text-[#D99A43]' :
                    'bg-neutral-100 text-[#737D75]'
                  }`}>
                    {currentUser.driverVerificationStatus}
                  </span>
                </div>

                {currentUser.driverVerificationStatus === 'approved' ? (
                  <div className="p-5 bg-[#38866B]/10 rounded-2xl border border-[#38866B]/20 space-y-3">
                    <div className="flex items-center gap-2 text-[#38866B]">
                      <CheckCircle2 className="w-5 h-5" />
                      <span className="font-bold text-sm">Verified College Driver Status</span>
                    </div>
                    <p className="text-xs text-[#737D75] leading-relaxed">
                      Your government driving license and college vehicle registration plate are vetted by campus security.
                    </p>
                    <div className="p-3 bg-white rounded-xl border border-[#E6E9E2] text-xs space-y-1">
                      <p><span className="text-[#737D75]">License:</span> <span className="font-bold">{currentUser.driverDocuments?.licenseNumber}</span></p>
                      <p><span className="text-[#737D75]">Registered Plate:</span> <span className="font-bold">{currentUser.driverDocuments?.vehicleRegNumber}</span></p>
                      <p><span className="text-[#737D75]">Vehicle:</span> <span className="font-bold">{currentUser.vehicle?.make} {currentUser.vehicle?.model} ({currentUser.vehicle?.color})</span></p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleDriverVerify} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                        Driving License Number
                      </label>
                      <input
                        type="text"
                        required
                        value={licenseInput}
                        onChange={(e) => setLicenseInput(e.target.value)}
                        placeholder="TN38 20220019284"
                        className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#E6E9E2] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                        Vehicle Registration Number
                      </label>
                      <input
                        type="text"
                        required
                        value={rcInput}
                        onChange={(e) => setRcInput(e.target.value)}
                        placeholder="TN 38 CS 4410"
                        className="w-full px-3.5 py-2 text-xs rounded-xl border border-[#E6E9E2] outline-none"
                      />
                    </div>

                    <div className="border border-dashed border-[#A8BDA9] rounded-2xl p-4 text-center space-y-2 bg-[#FAFBF9]">
                      <Upload className="w-6 h-6 text-[#174B3A] mx-auto" />
                      <p className="text-xs font-bold text-[#202923]">Upload Driving License & Vehicle RC Document</p>
                      <p className="text-[10px] text-[#737D75]">PNG, JPG, or PDF up to 5MB</p>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#174B3A] hover:bg-[#103629] text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
                    >
                      Submit for Security Verification
                    </button>
                  </form>
                )}
              </div>

            </div>

          </div>

          {/* Safety Report Modal */}
          {reportModalOpen && (
            <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-[#E6E9E2] shadow-xl space-y-4">
                <div className="border-b border-[#E6E9E2] pb-3">
                  <h3 className="font-extrabold text-base text-[#C95D54]">Campus Safety & Incident Desk</h3>
                  <p className="text-xs text-[#737D75]">Confidential reporting handled directly by college student welfare officers.</p>
                </div>

                <form onSubmit={handleReportSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#202923] mb-1">Reported Student / Driver Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rashid K."
                      value={reportUser}
                      onChange={(e) => setReportUser(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#E6E9E2] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#202923] mb-1">Incident Category</label>
                    <select
                      value={reportCategory}
                      onChange={(e) => setReportCategory(e.target.value as any)}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#E6E9E2] bg-white outline-none"
                    >
                      <option value="Unsafe Driving">Unsafe Driving / Speeding</option>
                      <option value="Inappropriate Conduct">Inappropriate Conduct / Harassment</option>
                      <option value="No-Show">Last-minute No-Show</option>
                      <option value="Fare Dispute">Unfair Fare / Overcharging</option>
                      <option value="Other">Other Policy Violation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#202923] mb-1">Details of what occurred</label>
                    <textarea
                      rows={3}
                      required
                      value={reportDesc}
                      onChange={(e) => setReportDesc(e.target.value)}
                      placeholder="Describe time, location, and details..."
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#E6E9E2] outline-none"
                    ></textarea>
                  </div>

                  <div className="flex justify-end gap-2 pt-3 border-t border-[#E6E9E2]">
                    <button
                      type="button"
                      onClick={() => setReportModalOpen(false)}
                      className="px-4 py-2 text-xs font-bold text-[#737D75] hover:bg-[#F7F7F2] rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#C95D54] hover:bg-red-700 text-white text-xs font-bold rounded-xl"
                    >
                      Submit Confidential Report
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
