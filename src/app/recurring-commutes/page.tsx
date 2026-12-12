"use client";

import React, { useState } from 'react';
import { useCampus } from '@/context/CampusContext';
import { Navigation } from '@/components/Navigation';
import { StudentSidebar } from '@/components/StudentSidebar';
import { Repeat, Plus, Users, Clock, MapPin, CheckCircle2, PauseCircle, PlayCircle, Sparkles } from 'lucide-react';

export default function RecurringCommutesPage() {
  const { recurringCommutes, toggleRecurringCommute, addRecurringCommute } = useCampus();
  
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [source, setSource] = useState('Sri Eshwar College Campus');
  const [destination, setDestination] = useState('Gandhipuram Bus Stand');
  const [selectedDays, setSelectedDays] = useState<string[]>(['Friday']);
  const [preferredTime, setPreferredTime] = useState('5:00 PM');
  const [roleType, setRoleType] = useState<'driver' | 'passenger'>('passenger');

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter(d => d !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDays.length === 0) return;
    addRecurringCommute({
      title: title || `${source.split(' ')[0]} to ${destination.split(' ')[0]}`,
      source,
      destination,
      daysOfWeek: selectedDays,
      preferredTime,
      roleType,
      isActive: true
    });
    setModalOpen(false);
    setTitle('');
  };

  return (
    <div className="min-h-screen bg-[#F7F7F2]">
      <Navigation />

      <div className="flex max-w-7xl mx-auto">
        <StudentSidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          <div className="bg-white rounded-3xl border border-[#E6E9E2] p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#174B3A]/10 text-[#174B3A] text-xs font-bold mb-1">
                <Sparkles className="w-3 h-3" />
                Automatic Peer Synchronization
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#103629]">Weekly Commute Planner</h1>
              <p className="text-xs text-[#737D75]">Set your weekly routine once. CampusRide will notify compatible peers traveling the same corridor.</p>
            </div>

            <button
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#174B3A] text-white text-xs font-bold hover:bg-[#103629] transition-all shrink-0"
            >
              <Plus className="w-4 h-4 text-[#D9E9A8]" />
              Add Recurring Route
            </button>
          </div>

          {/* Commutes List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recurringCommutes.map(commute => (
              <div
                key={commute.id}
                className={`bg-white rounded-3xl border p-6 shadow-xs space-y-4 transition-all ${
                  commute.isActive ? 'border-[#174B3A]/30' : 'border-[#E6E9E2] opacity-70'
                }`}
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#E6E9E2]">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#174B3A] text-white text-[10px] font-bold">
                      {commute.roleType === 'driver' ? 'Driver Schedule' : 'Passenger Routine'}
                    </span>
                    <span className="text-xs font-bold text-[#38866B]">
                      {commute.isActive ? 'Active' : 'Paused'}
                    </span>
                  </div>

                  <button
                    onClick={() => toggleRecurringCommute(commute.id)}
                    className="text-xs font-bold text-[#737D75] hover:text-[#174B3A] flex items-center gap-1"
                  >
                    {commute.isActive ? (
                      <>
                        <PauseCircle className="w-4 h-4 text-amber-600" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <PlayCircle className="w-4 h-4 text-[#38866B]" />
                        <span>Activate</span>
                      </>
                    )}
                  </button>
                </div>

                <div>
                  <h3 className="font-extrabold text-base text-[#202923]">{commute.title}</h3>
                  <p className="text-xs text-[#737D75] mt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#174B3A]" />
                    {commute.source} → {commute.destination}
                  </p>
                </div>

                <div className="p-3 bg-[#F7F7F2] rounded-2xl border border-[#E6E9E2] space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[#737D75]">Travel Days:</span>
                    <span className="font-bold text-[#103629]">{commute.daysOfWeek.join(', ')}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#737D75]">Departure Window:</span>
                    <span className="font-bold text-[#103629]">{commute.preferredTime}</span>
                  </div>
                </div>

                {/* Compatible Commuters Spotlight */}
                <div className="pt-2 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-[#38866B] font-semibold">
                    <Users className="w-4 h-4" />
                    <span>{commute.matchedPeersCount} students share this timetable</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Modal to add recurring commute */}
          {modalOpen && (
            <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-[#E6E9E2] shadow-xl space-y-5">
                <div className="border-b border-[#E6E9E2] pb-3">
                  <h3 className="font-extrabold text-lg text-[#103629]">Add Recurring Schedule</h3>
                  <p className="text-xs text-[#737D75]">Automate your weekly ride matching.</p>
                </div>

                <form onSubmit={handleCreate} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                      Schedule Label
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Weekend Home Return"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-[#E6E9E2] outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                        From
                      </label>
                      <input
                        type="text"
                        value={source}
                        onChange={(e) => setSource(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-[#E6E9E2] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                        To
                      </label>
                      <input
                        type="text"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-[#E6E9E2] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1.5">
                      Days of the Week
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {daysOfWeek.map(d => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => toggleDay(d)}
                          className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-all ${
                            selectedDays.includes(d) 
                              ? 'bg-[#174B3A] text-white border-[#174B3A]' 
                              : 'bg-[#F7F7F2] text-[#737D75] border-[#E6E9E2]'
                          }`}
                        >
                          {d.slice(0, 3)}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                        Time Window
                      </label>
                      <input
                        type="text"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        placeholder="5:00 PM - 5:30 PM"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-[#E6E9E2] outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#202923] uppercase tracking-wider mb-1">
                        Primary Role
                      </label>
                      <select
                        value={roleType}
                        onChange={(e) => setRoleType(e.target.value as any)}
                        className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-[#E6E9E2] bg-white outline-none"
                      >
                        <option value="passenger">Passenger</option>
                        <option value="driver">Driver (Offering seats)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-3 border-t border-[#E6E9E2]">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="px-4 py-2 rounded-xl text-xs font-bold text-[#737D75] hover:bg-[#F7F7F2]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-[#174B3A] text-white text-xs font-bold hover:bg-[#103629]"
                    >
                      Save Commute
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
