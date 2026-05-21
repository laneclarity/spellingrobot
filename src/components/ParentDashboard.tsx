/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StudentProfile, ActivityItem } from '../types';
import { PARENT_IMAGE } from '../data';

interface ParentDashboardProps {
  profiles: StudentProfile[];
  activities: ActivityItem[];
  onAddChildClick: () => void;
  onNavigateToUploadList: () => void;
  onNavigateToAssignTest: () => void;
  onSelectStudentProfile: (student: StudentProfile) => void;
  onViewActivityDetails: (activity: ActivityItem) => void;
}

export default function ParentDashboard({
  profiles,
  activities,
  onAddChildClick,
  onNavigateToUploadList,
  onNavigateToAssignTest,
  onSelectStudentProfile,
  onViewActivityDetails
}: ParentDashboardProps) {
  return (
    <div className="w-full space-y-10 animate-fade-in max-w-4xl mx-auto p-6 pb-24">
      
      {/* Upper parent welcome band */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-[2rem] border border-[#e5eeff] shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#0058be] shadow-sm">
            <img 
              src={PARENT_IMAGE} 
              alt="Parent guardian headshot" 
              className="w-full h-full object-cover" 
            />
          </div>
          <div>
            <h2 className="text-2xl font-black text-[#0b1c30]">Welcome back, Parent!</h2>
            <p className="text-sm font-medium text-slate-500">Here's how your little learners are doing today.</p>
          </div>
        </div>

        {/* Rapid Parental CTA links */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={onNavigateToUploadList}
            className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#eff4ff] hover:bg-[#dce9ff] text-[#0058be] font-bold text-xs cursor-pointer transition-colors"
          >
            <span className="material-symbols-outlined text-base">cloud_upload</span>
            <span>Upload Lists</span>
          </button>
          <button
            onClick={onNavigateToAssignTest}
            className="flex-1 md:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0058be] hover:bg-[#2170e4] text-white font-bold text-xs cursor-pointer transition-transform hover:scale-[1.01] shadow-sm"
          >
            <span className="material-symbols-outlined text-base font-bold">assignment_turned_in</span>
            <span>Assign Test</span>
          </button>
        </div>
      </section>

      {/* Children list profiles section layout */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h3 className="text-xs tracking-wider uppercase font-black text-slate-500">My Children</h3>
          <button
            onClick={onAddChildClick}
            className="flex items-center gap-1 text-[#0058be] hover:text-[#2170e4] text-xs font-bold font-sans cursor-pointer"
          >
            <span className="material-symbols-outlined text-base font-bold">add_circle</span>
            <span>Add Child</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {profiles.map((profile) => (
            <div
              key={profile.id}
              onClick={() => onSelectStudentProfile(profile)}
              className="bg-white rounded-2xl p-5 border-b-4 border border-solid border-[#e5eeff] hover:border-[#0058be] shadow-sm flex items-center gap-4 cursor-pointer hover:shadow-md transition-all active:scale-[0.99] group text-left"
            >
              <div className="relative">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-slate-100 shadow-sm">
                  <img 
                    src={profile.avatarUrl} 
                    alt={profile.name} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                {profile.level >= 10 ? (
                  <div className="absolute -bottom-1 -right-1 bg-emerald-600 text-white w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
                    <span className="material-symbols-outlined text-[13px] font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                  </div>
                ) : (
                  <div className="absolute -bottom-1 -right-1 bg-amber-500 text-white w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
                    <span className="material-symbols-outlined text-[13px] font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  </div>
                )}
              </div>

              <div className="flex-grow min-w-0">
                <h4 className="font-extrabold text-[#0b1c30] text-lg leading-tight group-hover:text-[#0058be] transition-colors">{profile.name}</h4>
                <p className="text-xs font-bold text-slate-500 mt-1">{profile.grade} • {profile.xp} XP</p>
                
                {/* Simulated dynamic progress bar towards next level */}
                <div className="mt-3 w-36 max-w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${profile.level >= 10 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                    style={{ width: `${(profile.xp % 100)}%` }} // modular representation of XP progress
                  />
                </div>
              </div>

              <span className="material-symbols-outlined ml-auto text-slate-400 group-hover:text-[#0058be] transition-colors">chevron_right</span>
            </div>
          ))}
        </div>
      </section>

      {/* Grid containing Activity and Goals */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Recent Activity summary list left panel (span-2) */}
        <section className="space-y-4 md:col-span-2">
          <h3 className="text-xs tracking-wider uppercase font-black text-slate-500">Recent Activity</h3>
          <div className="bg-white rounded-3xl border border-[#e5eeff] p-2 divide-y divide-slate-100 shadow-sm">
            {activities.map((act) => (
              <div
                key={act.id}
                onClick={() => onViewActivityDetails(act)}
                className="p-4 flex items-center gap-4 hover:bg-slate-50 rounded-2xl transition-all cursor-pointer text-left"
              >
                {/* Left activity type icon circular framework */}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  act.type === 'completed_list' 
                    ? 'bg-blue-50 text-[#0058be]' 
                    : act.type === 'award' 
                    ? 'bg-amber-50 text-amber-600' 
                    : 'bg-emerald-50 text-emerald-600'
                }`}>
                  <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {act.type === 'completed_list' 
                      ? 'spellcheck' 
                      : act.type === 'award' 
                      ? 'trophy' 
                      : 'assessment'}
                  </span>
                </div>

                <div className="flex-grow min-w-0">
                  <div className="flex justify-between items-start gap-1">
                    <p className="font-extrabold text-[#0b1c30] text-sm truncate">{act.title}</p>
                    <span className="text-[11px] font-bold text-slate-400 shrink-0">{act.timeAgo}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    {act.score && (
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-[10px] font-black">
                        {act.score}
                      </span>
                    )}
                    {act.xpEarned && (
                      <span className="text-xs text-slate-500 font-bold">
                        +{act.xpEarned} XP Earned
                      </span>
                    )}
                    {!act.score && !act.xpEarned && (
                      <p className="text-xs text-slate-500 font-medium leading-normal truncate">{act.details}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Dynamic Goal Progress side panel */}
        <section className="space-y-4">
          <h3 className="text-xs tracking-wider uppercase font-black text-slate-500">Weekly Goal</h3>
          
          <div className="bg-[#0058be] text-white p-6 rounded-3xl relative overflow-hidden shadow-md flex flex-col justify-between h-56 text-left">
            {/* Outline mascot robot background */}
            <span className="material-symbols-outlined absolute -right-6 -bottom-6 text-[140px] opacity-10 rotate-12 pointer-events-none select-none">
              smart_toy
            </span>

            <div className="relative z-10 space-y-2">
              <h4 className="text-xl font-black">Weekend Goal</h4>
              <p className="text-xs text-blue-100 font-medium leading-relaxed">
                Complete 2 more lessons to unlock the brand new <span className="text-[#ffdf9f] font-bold">"Galaxy Explorer"</span> avatar!
              </p>
            </div>

            <div className="relative z-10 w-full pt-4">
              <div className="flex justify-between text-xs font-bold mb-1 opacity-90">
                <span>Progress</span>
                <span>80%</span>
              </div>
              <div className="w-full h-3.5 bg-white/20 rounded-full overflow-hidden p-0.5">
                <div 
                  className="bg-white h-full rounded-full transition-all duration-1000" 
                  style={{ width: '80%' }}
                />
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
