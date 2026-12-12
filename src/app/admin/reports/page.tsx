"use client";

import React, { useState } from 'react';
import { useCampus } from '@/context/CampusContext';
import { Navigation } from '@/components/Navigation';
import { AdminSidebar } from '@/components/AdminSidebar';
import { AlertTriangle, ShieldCheck, CheckCircle2, Clock, User, AlertCircle } from 'lucide-react';

export default function AdminReportsPage() {
  const { reports, showToast } = useCampus();
  const [localReports, setLocalReports] = useState(reports);

  const handleResolve = (id: string) => {
    setLocalReports(prev => prev.map(r => r.id === id ? { ...r, status: 'resolved', actionTaken: 'Disciplinary hearing completed. Strike issued.' } : r));
    showToast('Report Resolved', 'Safety incident logged and marked resolved.', 'success');
  };

  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <AdminSidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#103629]">Safety Complaints & Disciplinary Desk</h1>
              <p className="text-xs text-[#737D75]">Investigate passenger grievances, unsafe driving reports, and campus transit code violations.</p>
            </div>

            <span className="px-3 py-1 bg-red-100 text-[#C95D54] text-xs font-bold rounded-full">
              {localReports.filter(r => r.status !== 'resolved').length} Open Matters
            </span>
          </div>

          <div className="space-y-4">
            {localReports.map(rep => (
              <div
                key={rep.id}
                className={`bg-white rounded-3xl border p-6 shadow-xs space-y-4 ${
                  rep.status === 'investigating' ? 'border-[#D99A43]' :
                  rep.status === 'pending' ? 'border-red-300' : 'border-[#E6E9E2]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#E6E9E2] gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      rep.status === 'resolved' ? 'bg-[#38866B]/15 text-[#38866B]' :
                      rep.status === 'investigating' ? 'bg-amber-100 text-[#D99A43]' :
                      'bg-red-100 text-[#C95D54]'
                    }`}>
                      {rep.status}
                    </span>
                    <span className="text-xs font-bold text-[#103629]">{rep.category}</span>
                  </div>

                  <span className="text-xs text-[#737D75]">{rep.reportedAt}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <p><span className="text-[#737D75]">Reported Driver / Student:</span> <span className="font-extrabold text-[#202923]">{rep.reportedUserName}</span></p>
                    <p><span className="text-[#737D75]">Submitted By:</span> <span className="font-semibold text-[#202923]">{rep.reportedByName}</span></p>
                  </div>

                  <div className="p-3 bg-[#FAFBF9] rounded-xl border border-[#E6E9E2]">
                    <p className="font-bold text-[#103629] mb-1">Grievance Description:</p>
                    <p className="text-[#737D75] italic leading-relaxed">"{rep.description}"</p>
                  </div>
                </div>

                {rep.actionTaken && (
                  <div className="p-3 bg-[#38866B]/10 rounded-xl border border-[#38866B]/20 text-xs">
                    <span className="font-bold text-[#38866B]">Disciplinary Action Logged:</span> {rep.actionTaken}
                  </div>
                )}

                {rep.status !== 'resolved' && (
                  <div className="pt-2 border-t border-[#E6E9E2] flex items-center justify-end gap-2">
                    <button
                      onClick={() => handleResolve(rep.id)}
                      className="px-4 py-2 bg-[#174B3A] hover:bg-[#103629] text-white text-xs font-bold rounded-xl shadow-xs"
                    >
                      Issue Caution & Resolve Matter
                    </button>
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
