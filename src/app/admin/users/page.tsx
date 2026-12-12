"use client";

import React, { useState } from 'react';
import { useCampus } from '@/context/CampusContext';
import { Navigation } from '@/components/Navigation';
import { AdminSidebar } from '@/components/AdminSidebar';
import { Users, Search, ShieldCheck, Mail, Phone, Filter, MoreVertical } from 'lucide-react';

export default function AdminUsersPage() {
  const { currentUser } = useCampus();
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');

  const mockUsers = [
    {
      id: 'usr_me',
      name: 'Kavin Raj',
      email: 'kavin.r@sece.ac.in',
      dept: 'Computer Science & Eng',
      role: 'Student & Driver',
      verified: true,
      tripsCount: 43,
      status: 'Active'
    },
    {
      id: 'usr_arun',
      name: 'Arun Prasath',
      email: 'arun.p@sece.ac.in',
      dept: 'Computer Science & Eng',
      role: 'Student & Driver',
      verified: true,
      tripsCount: 42,
      status: 'Active'
    },
    {
      id: 'usr_divya',
      name: 'Divya Dharshini',
      email: 'divya.d@sece.ac.in',
      dept: 'Electronics & Comm',
      role: 'Student & Driver',
      verified: true,
      tripsCount: 29,
      status: 'Active'
    },
    {
      id: 'usr_rohit',
      name: 'Rohit Balaji',
      email: 'rohit.b@sece.ac.in',
      dept: 'Information Tech',
      role: 'Passenger Only',
      verified: true,
      tripsCount: 16,
      status: 'Active'
    },
    {
      id: 'usr_rashid',
      name: 'Rashid K.',
      email: 'rashid.k@sece.ac.in',
      dept: 'Mechanical Eng',
      role: 'Student & Driver',
      verified: true,
      tripsCount: 11,
      status: 'Cautioned'
    }
  ];

  const filtered = mockUsers.filter(u => {
    if (searchTerm && !u.name.toLowerCase().includes(searchTerm.toLowerCase()) && !u.email.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }
    if (deptFilter !== 'All' && !u.dept.includes(deptFilter)) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <AdminSidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#103629]">Student User Directory</h1>
              <p className="text-xs text-[#737D75]">Directory of accredited Sri Eshwar institutional users with verified campus domains.</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-[#174B3A] text-white text-xs font-bold rounded-full">
                {filtered.length} Enrolled Students
              </span>
            </div>
          </div>

          {/* Search & Filter Header */}
          <div className="bg-white p-4 rounded-2xl border border-[#E6E9E2] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-[#737D75] absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search by student name or college email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#E6E9E2] outline-none"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-[#737D75] font-semibold">Department:</span>
              <select
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#E6E9E2] outline-none bg-white font-medium"
              >
                <option value="All">All Departments</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Electronics">Electronics</option>
                <option value="Mechanical">Mechanical</option>
                <option value="Information Tech">Information Tech</option>
              </select>
            </div>
          </div>

          {/* Users Table */}
          <div className="bg-white rounded-3xl border border-[#E6E9E2] shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAFBF9] border-b border-[#E6E9E2] text-[#737D75] uppercase text-[10px] font-bold">
                  <tr>
                    <th className="px-6 py-4">Student Name & Domain</th>
                    <th className="px-6 py-4">Department</th>
                    <th className="px-6 py-4">Platform Role</th>
                    <th className="px-6 py-4">Completed Trips</th>
                    <th className="px-6 py-4">Account Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E9E2]">
                  {filtered.map(user => (
                    <tr key={user.id} className="hover:bg-[#F7F7F2]/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#202923]">{user.name}</span>
                          {user.verified && (
                            <ShieldCheck className="w-3.5 h-3.5 text-[#38866B]" />
                          )}
                        </div>
                        <p className="text-[11px] text-[#737D75]">{user.email}</p>
                      </td>
                      <td className="px-6 py-4 text-[#737D75] font-medium">{user.dept}</td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#174B3A]/10 text-[#174B3A] font-bold text-[10px]">
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold text-[#103629] tabular-nums">{user.tripsCount}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          user.status === 'Active' ? 'bg-[#38866B]/15 text-[#38866B]' : 'bg-red-100 text-[#C95D54]'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-xs font-bold text-[#174B3A] hover:underline">
                          View Dossier
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
