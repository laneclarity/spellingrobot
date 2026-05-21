/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ROBOT_LANDING_LOGO } from '../data';

interface LandingScreenProps {
  onSignUp: () => void;
  onLogIn: () => void;
}

export default function LandingScreen({ onSignUp, onLogIn }: LandingScreenProps) {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden max-w-4xl mx-auto">
      
      {/* Absolute Ambient Background blurs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#e5eeff] rounded-full blur-[90px] opacity-70 pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#faf0d9] rounded-full blur-[100px] opacity-50 pointer-events-none z-0"></div>

      {/* Main Container */}
      <div className="relative z-10 flex-grow flex flex-col items-center justify-center max-w-md w-full">
        
        {/* Animated Bouncing Robot Logo container */}
        <div className="mb-8 w-44 h-44 md:w-56 md:h-56 relative group">
          <div className="absolute inset-0 bg-[#0058be]/10 rounded-full blur-2xl animate-pulse"></div>
          {/* Gentle vertical floating style */}
          <img 
            alt="SpellingRobot Character logo" 
            className="w-full h-full object-contain drop-shadow-2xl animate-wiggle"
            src={ROBOT_LANDING_LOGO} 
            style={{ animation: 'float 3.5s ease-in-out infinite' }}
          />
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-[#0058be] font-sans mb-3">
          SpellingRobot
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-[#424754] max-w-sm leading-relaxed mb-10 text-center font-medium">
          Your child's personal spelling buddy — <span className="text-[#0058be] font-bold">anytime, anywhere</span>
        </p>

        {/* Interactive spelling decorative bubbles on large displays */}
        <div className="absolute left-[-20%] top-[20%] hidden xl:block transform -rotate-12 select-none pointer-events-none">
          <div className="bg-white border-b-4 border-[#2170e4] px-5 py-3.5 rounded-2xl shadow-lg flex items-center gap-3">
            <span className="text-lg font-bold text-[#0058be] tracking-wider">A - P - P - L - E</span>
            <span className="material-symbols-outlined text-emerald-500 font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          </div>
        </div>

        <div className="absolute right-[-20%] bottom-[30%] hidden xl:block transform rotate-6 select-none pointer-events-none">
          <div className="bg-white border-b-4 border-[#ffdf9f] px-5 py-3.5 rounded-2xl shadow-lg flex items-center gap-3">
            <span className="material-symbols-outlined text-amber-500 font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <span className="text-lg font-bold text-[#0b1c30]">Level 12 Achieved!</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full space-y-4 max-w-xs">
          <button 
            onClick={onSignUp}
            className="w-full h-15 bg-[#0058be] hover:bg-[#2170e4] text-white font-bold text-lg rounded-2xl shadow-[0_4px_0_0_#004395] active:shadow-none hover:scale-[1.01] active:translate-y-1 transition-all duration-150 flex items-center justify-center cursor-pointer"
          >
            Sign Up
          </button>
          <button 
            onClick={onLogIn}
            className="w-full h-15 bg-[#dce9ff] hover:bg-[#c2d6ff] text-[#0058be] font-bold text-lg rounded-2xl shadow-[0_4px_0_0_#adc6ff] active:shadow-none hover:scale-[1.01] active:translate-y-1 transition-all duration-150 flex items-center justify-center cursor-pointer"
          >
            Log In
          </button>
        </div>

        {/* Trust Indicator badge */}
        <div className="mt-12 flex items-center gap-2 text-slate-500 text-sm font-semibold bg-white/60 px-4 py-2 rounded-full border border-slate-100 shadow-sm">
          <span className="material-symbols-outlined text-[#795900]" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
          <p>Trusted by 50,000+ parents</p>
        </div>
      </div>

      {/* Landing Footer decoration */}
      <footer className="w-full mt-auto pt-10 flex justify-center pb-4">
        <div className="flex gap-10">
          <div className="flex flex-col items-center opacity-50 hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined text-2xl text-[#0058be]">school</span>
            <span className="text-xs uppercase tracking-wider font-bold mt-1 text-[#0b1c30]">Learn</span>
          </div>
          <div className="flex flex-col items-center opacity-50 hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined text-2xl text-[#795900]">videogame_asset</span>
            <span className="text-xs uppercase tracking-wider font-bold mt-1 text-[#0b1c30]">Play</span>
          </div>
          <div className="flex flex-col items-center opacity-50 hover:opacity-100 transition-opacity">
            <span className="material-symbols-outlined text-2xl text-emerald-600">auto_graph</span>
            <span className="text-xs uppercase tracking-wider font-bold mt-1 text-[#0b1c30]">Grow</span>
          </div>
        </div>
      </footer>

      {/* Styled animation keyframes embedding for gentle floating effect */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
      `}</style>
    </div>
  );
}
