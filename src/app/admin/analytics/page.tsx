"use client";

import React from 'react';
import { Navigation } from '@/components/Navigation';
import { AdminSidebar } from '@/components/AdminSidebar';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line 
} from 'recharts';
import { TrendingUp, Leaf, ShieldCheck, Fuel } from 'lucide-react';

const weeklyRidesData = [
  { day: 'Mon', rides: 48, students: 96 },
  { day: 'Tue', rides: 34, students: 68 },
  { day: 'Wed', rides: 42, students: 84 },
  { day: 'Thu', rides: 39, students: 78 },
  { day: 'Fri', rides: 88, students: 176 },
  { day: 'Sat', rides: 56, students: 112 },
  { day: 'Sun', rides: 62, students: 124 },
];

const corridorDensityData = [
  { corridor: 'Campus ↔ Gandhipuram', trips: 142 },
  { corridor: 'Campus ↔ CBE Railway Stn', trips: 118 },
  { corridor: 'Campus ↔ Kinathukadavu', trips: 94 },
  { corridor: 'Campus ↔ Pollachi Stand', trips: 76 },
  { corridor: 'Campus ↔ Malumichampatti', trips: 45 },
];

export default function AdminAnalyticsPage() {
  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <AdminSidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#103629]">Campus Mobility Analytics</h1>
              <p className="text-xs text-[#737D75]">Route utilization trends, student ridership volume, and environmental sustainability metrics.</p>
            </div>

            <span className="text-xs font-bold text-[#174B3A] bg-[#D9E9A8]/40 px-3 py-1.5 rounded-full">
              Fall 2026 Semester Dataset
            </span>
          </div>

          {/* Top Impact Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-[#E6E9E2]">
              <p className="text-xs text-[#737D75] font-semibold">Total Passengers Moved</p>
              <p className="text-2xl font-black text-[#103629] mt-1 tabular-nums">2,840</p>
              <p className="text-[10px] text-[#38866B] font-bold mt-1">Across 1,240 carpools</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E6E9E2]">
              <p className="text-xs text-[#737D75] font-semibold">Student Fuel Savings</p>
              <p className="text-2xl font-black text-[#174B3A] mt-1 tabular-nums">₹3,84,200</p>
              <p className="text-[10px] text-[#38866B] font-bold mt-1">Split fairly via caps</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E6E9E2]">
              <p className="text-xs text-[#737D75] font-semibold">CO₂ Offset</p>
              <p className="text-2xl font-black text-[#38866B] mt-1 tabular-nums">4.8 Tons</p>
              <p className="text-[10px] text-[#737D75] mt-1">Vehicles consolidated</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#E6E9E2]">
              <p className="text-xs text-[#737D75] font-semibold">Safety Incident Rate</p>
              <p className="text-2xl font-black text-[#103629] mt-1 tabular-nums">0.08%</p>
              <p className="text-[10px] text-[#38866B] font-bold mt-1">Zero major infractions</p>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Weekly Demand Patterns */}
            <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#E6E9E2]">
                <h3 className="font-extrabold text-sm text-[#103629]">Weekly Journey Demand (Peak on Friday/Sunday)</h3>
                <span className="text-[11px] text-[#737D75]">Journeys vs Students</span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyRidesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F0F2EB" />
                    <XAxis dataKey="day" stroke="#737D75" fontSize={11} />
                    <YAxis stroke="#737D75" fontSize={11} />
                    <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid #E6E9E2' }} />
                    <Bar dataKey="students" fill="#174B3A" radius={[6, 6, 0, 0]} name="Students Traveling" />
                    <Bar dataKey="rides" fill="#A8BDA9" radius={[6, 6, 0, 0]} name="Vehicles Scheduled" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Corridor Volume */}
            <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#E6E9E2]">
                <h3 className="font-extrabold text-sm text-[#103629]">Top Campus Corridors</h3>
                <span className="text-[11px] text-[#737D75]">Trips Completed</span>
              </div>

              <div className="space-y-3 pt-2">
                {corridorDensityData.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-[#202923]">{item.corridor}</span>
                      <span className="font-extrabold text-[#174B3A] tabular-nums">{item.trips} trips</span>
                    </div>
                    <div className="w-full bg-[#E6E9E2] h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-[#174B3A] h-full rounded-full"
                        style={{ width: `${(item.trips / 142) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
