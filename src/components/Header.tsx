/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ROBOT_HEADER_LOGO } from '../data';

interface HeaderProps {
  currentScreen: string;
  onNavigateHome: () => void;
  activeStudentAvatar?: string;
  onNavigateParentControls?: () => void;
  timeLeft: number; // in seconds
  setTimeLeft: React.Dispatch<React.SetStateAction<number>>;
}

export default function Header({
  currentScreen,
  onNavigateHome,
  activeStudentAvatar,
  onNavigateParentControls,
  timeLeft,
  setTimeLeft
}: HeaderProps) {
  
  // Format seconds to MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Screen time countdown effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Reset timer when reached 0 to simulate unlimited session, but alert can show
          return 900; 
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [setTimeLeft]);

  // Determine timer label styling (Traffic Light System)
  const getTimerStyle = () => {
    if (timeLeft > 300) {
      return 'bg-emerald-50 text-emerald-700 border-emerald-200'; // Safe
    } else if (timeLeft > 60) {
      return 'bg-amber-50 text-amber-700 border-amber-200'; // Warning
    } else {
      return 'bg-rose-50 text-rose-700 border-rose-200 animate-pulse'; // Danger
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-[#e5eeff] h-16 flex items-center justify-between px-6">
      {/* Branding */}
      <div 
        onClick={onNavigateHome}
        className="flex items-center gap-2 cursor-pointer group"
      >
        <img 
          src={ROBOT_HEADER_LOGO} 
          alt="SpellingRobot logo" 
          className="w-9 h-9 object-contain bg-blue-100 p-1.5 rounded-full group-hover:scale-105 transition-transform" 
        />
        <h1 className="text-xl md:text-2xl font-bold font-sans tracking-tight text-[#0058be]">
          SpellingRobot
        </h1>
      </div>

      {/* Stats and Profile Actions */}
      <div className="flex items-center gap-3">
        {/* Screen Time Timer Gauge */}
        <div 
          title="Daily Learning Timer"
          className={`px-3 py-1.5 rounded-full border text-sm font-semibold flex items-center gap-1.5 shadow-sm transition-colors ${getTimerStyle()}`}
        >
          <span className="material-symbols-outlined text-[18px]">timer</span>
          <span className="font-mono">{formatTime(timeLeft)}</span>
        </div>

        {/* Profile Circle or Parental Pin access */}
        {activeStudentAvatar ? (
          <div 
            onClick={onNavigateParentControls}
            className="w-10 h-10 rounded-full border-2 border-[#0058be] hover:border-[#2170e4] overflow-hidden cursor-pointer shadow-sm transition-transform active:scale-95"
            title="Switch Profile / Parent Dashboard"
          >
            <img 
              src={activeStudentAvatar} 
              alt="Student Avatar" 
              className="w-full h-full object-cover" 
            />
          </div>
        ) : (
          <button 
            onClick={onNavigateParentControls}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
            title="Parent Area"
          >
            <span className="material-symbols-outlined text-xl">admin_panel_settings</span>
          </button>
        )}
      </div>
    </header>
  );
}
