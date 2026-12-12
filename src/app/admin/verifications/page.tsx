"use client";

import React, { useState } from 'react';
import { useCampus } from '@/context/CampusContext';
import { Navigation } from '@/components/Navigation';
import { AdminSidebar } from '@/components/AdminSidebar';
import { ShieldCheck, CheckCircle2, XCircle, FileText, AlertCircle, Eye } from 'lucide-react';

export default function AdminVerificationsPage() {
  const { showToast } = useCampus();

  const [verifications, setVerifications] = useState([
    {
      id: 'ver-1',
      studentName: 'Siddharth M.',
      studentEmail: 'siddharth.m@sece.ac.in',
      dept: 'Mechanical Engineering (2025)',
      vehicle: 'Royal Enfield Hunter 350',
      plate: 'TN 38 DU 5612',
      licenseNo: 'TN38 20230048191',
      submittedDate: '2026-11-27',
      status: 'pending'
    },
    {
      id: 'ver-2',
      studentName: 'Harish V.',
      studentEmail: 'harish.v@sece.ac.in',
      dept: 'Computer Science (2026)',
      vehicle: 'Mahindra XUV700 AX7',
      plate: 'TN 37 CY 9001',
      licenseNo: 'TN37 20210088190',
      submittedDate: '2026-11-25',
      status: 'approved'
    },
    {
      id: 'ver-3',
      studentName: 'Praveen Kumar',
      studentEmail: 'praveen.k@sece.ac.in',
      dept: 'Electrical & Electronics',
      vehicle: 'Yamaha MT-15',
      plate: 'TN 41 AX 2210',
      licenseNo: 'TN41 20240019280',
      submittedDate: '2026-11-24',
      status: 'rejected',
      reason: 'Expired learner permit submitted instead of permanent driver license.'
    }
  ]);

  const handleApprove = (id: string, name: string) => {
    setVerifications(prev => prev.map(v => v.id === id ? { ...v, status: 'approved' } : v));
    showToast('Driver Approved', `${name} is now authorized to offer campus rides.`, 'success');
  };

  const handleReject = (id: string, name: string) => {
    setVerifications(prev => prev.map(v => v.id === id ? { ...v, status: 'rejected' } : v));
    showToast('Verification Declined', `Declined driver credentials for ${name}.`, 'warning');
  };

  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <AdminSidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#103629]">Driver & Vehicle Verification Desk</h1>
              <p className="text-xs text-[#737D75]">Review student driver licenses, vehicle registration certificates, and college gate parking clearances.</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-amber-100 text-[#D99A43] text-xs font-bold rounded-full">
                {verifications.filter(v => v.status === 'pending').length} Awaiting Verification
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {verifications.map(item => (
              <div key={item.id} className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#E6E9E2] gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      item.status === 'approved' ? 'bg-[#38866B]/15 text-[#38866B]' :
                      item.status === 'pending' ? 'bg-amber-100 text-[#D99A43]' :
                      'bg-red-100 text-[#C95D54]'
                    }`}>
                      {item.status}
                    </span>
                    <span className="text-xs font-semibold text-[#737D75]">Submitted on {item.submittedDate}</span>
                  </div>

                  <span className="text-xs font-bold text-[#103629]">{item.vehicle}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm font-extrabold text-[#202923]">{item.studentName}</p>
                    <p className="text-xs text-[#737D75]">{item.studentEmail}</p>
                    <p className="text-[11px] text-[#174B3A] font-semibold">{item.dept}</p>
                  </div>

                  <div className="p-3 bg-[#F7F7F2] rounded-xl border border-[#E6E9E2] text-xs space-y-1">
                    <p><span className="text-[#737D75]">License Number:</span> <span className="font-bold text-[#202923]">{item.licenseNo}</span></p>
                    <p><span className="text-[#737D75]">Registration Plate:</span> <span className="font-bold text-[#202923]">{item.plate}</span></p>
                    {item.reason && (
                      <p className="text-[#C95D54] font-medium pt-1">Rejection reason: {item.reason}</p>
                    )}
                  </div>
                </div>

                {/* Verification Actions */}
                {item.status === 'pending' && (
                  <div className="pt-3 border-t border-[#E6E9E2] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => showToast('Document Opened', `Inspecting document image for ${item.licenseNo}`, 'info')}
                      className="text-xs font-bold text-[#174B3A] hover:underline flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View Uploaded Govt ID Document
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleReject(item.id, item.studentName)}
                        className="px-4 py-1.5 border border-red-200 text-[#C95D54] hover:bg-red-50 rounded-xl text-xs font-bold"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleApprove(item.id, item.studentName)}
                        className="px-5 py-1.5 bg-[#38866B] hover:bg-[#103629] text-white rounded-xl text-xs font-bold"
                      >
                        Approve Clearance
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
}
