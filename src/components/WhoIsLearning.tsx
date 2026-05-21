/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { ROBOT_READY_MASCOT } from '../data';

interface WhoIsLearningProps {
  profiles: StudentProfile[];
  onSelectStudent: (student: StudentProfile) => void;
  onAddChild: (name: string, grade: string) => void;
  onNavigateParentControls: () => void;
}

export default function WhoIsLearning({
  profiles,
  onSelectStudent,
  onAddChild,
  onNavigateParentControls
}: WhoIsLearningProps) {
  const [selectedStudent, setSelectedStudent] = useState<StudentProfile | null>(null);
  const [currentPin, setCurrentPin] = useState<string>('');
  const [pinError, setPinError] = useState<boolean>(false);
  
  // State for Add Child Dialogue
  const [isAddingChild, setIsAddingChild] = useState<boolean>(false);
  const [newChildName, setNewChildName] = useState<string>('');
  const [newChildGrade, setNewChildGrade] = useState<string>('Grade 1');

  // Success celebration modal state
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  const startPinFlow = (student: StudentProfile) => {
    setSelectedStudent(student);
    setCurrentPin('');
    setPinError(false);
  };

  const handleKeyPress = (num: number) => {
    if (currentPin.length < 4) {
      const pinNow = currentPin + num;
      setCurrentPin(pinNow);
      setPinError(false);

      if (pinNow.length === 4) {
        // Validate child profile PIN
        // If pin matches selectedStudent.pin (or if we let any PIN slide inside sandbox for simplicity, let's validate against original or '1234'/'0000'/'1111' but accept any 4 digits to make it easy of use, actually checking the profile PIN makes it brilliant!)
        if (pinNow === selectedStudent?.pin) {
          setShowSuccessModal(true);
        } else {
          // Play buzzer error or light up red
          setTimeout(() => {
            setPinError(true);
            setCurrentPin(''); // reset
          }, 300);
        }
      }
    }
  };

  const handleBackspace = () => {
    setCurrentPin((prev) => prev.slice(0, -1));
  };

  const handleConfirmAddChild = (e: React.FormEvent) => {
    e.preventDefault();
    if (newChildName.trim()) {
      onAddChild(newChildName, newChildGrade);
      setNewChildName('');
      setIsAddingChild(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center p-6 select-none max-w-lg mx-auto">
      
      {/* Dynamic render block: either profile select, PIN entry, or Success Celebration modal */}

      {!selectedStudent && !isAddingChild && (
        <div className="w-full space-y-10 animate-fade-in">
          {/* Welcome robot speech bubble & description */}
          <div className="text-center space-y-3">
            <img 
              alt="Friendly floating robot mascot" 
              className="w-24 h-24 mx-auto animate-bounce duration-1000" 
              src={ROBOT_READY_MASCOT} 
              style={{ animationDuration: '3s' }}
            />
            <h2 className="text-3xl font-bold font-sans text-[#0b1c30]">Who is learning today?</h2>
            <p className="text-lg text-[#5c4300] bg-amber-100/60 px-4 py-1 rounded-full inline-block font-semibold">
              Tap your profile to start!
            </p>
          </div>

          {/* Kids profile grid */}
          <div className="grid grid-cols-2 gap-4">
            {profiles.map((profile) => (
              <button
                key={profile.id}
                onClick={() => startPinFlow(profile)}
                className="group flex flex-col items-center bg-white p-5 rounded-2xl shadow-soft border-b-4 border-solid border-[#e5eeff] hover:border-[#0058be] hover:-translate-y-1 hover:shadow-lg transition-all duration-200 cursor-pointer text-center"
              >
                <div className="w-24 h-24 rounded-full overflow-hidden mb-4 bg-slate-50 border-4 border-[#eff4ff] group-hover:border-[#0058be]/20 transition-all">
                  <img 
                    alt={`${profile.name}'s Avatar`} 
                    className="w-full h-full object-cover" 
                    src={profile.avatarUrl} 
                  />
                </div>
                <span className="font-bold text-xl text-[#0b1c30]">{profile.name}</span>
                <span className="text-sm font-bold bg-[#eff4ff] text-[#0058be] px-3 py-0.5 rounded-full mt-2 font-mono">
                  Level {profile.level}
                </span>
              </button>
            ))}

            {/* Quick Add child slot */}
            <button
              onClick={() => setIsAddingChild(true)}
              className="flex flex-col items-center justify-center bg-slate-50 border-2 border-dashed border-[#c2c6d6] hover:border-[#0058be] hover:bg-[#eff4ff] p-5 rounded-2xl transition-all group text-center cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center bg-slate-200/50 group-hover:bg-[#005c22]/10 mb-3 transition-colors">
                <span className="material-symbols-outlined text-[36px] text-slate-500 group-hover:text-[#0058be]">add</span>
              </div>
              <span className="font-medium text-slate-600 group-hover:text-[#0058be] text-sm">Add Child</span>
            </button>
          </div>

          {/* Bottom adult settings controls access */}
          <div className="flex justify-center pt-4">
            <button
              onClick={onNavigateParentControls}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#dce9ff] text-[#0058be] font-bold text-sm tracking-wide shadow-sm hover:bg-[#c2d6ff] transition-all cursor-pointer hover:scale-[1.01]"
            >
              <span className="material-symbols-outlined text-lg">admin_panel_settings</span>
              <span>Parental Controls</span>
            </button>
          </div>
        </div>
      )}

      {/* Numerical PIN pad screen */}
      {selectedStudent && !showSuccessModal && (
        <div className="w-full space-y-8 animate-fade-in">
          {/* Back Action button */}
          <button
            onClick={() => setSelectedStudent(null)}
            className="flex items-center gap-1.5 text-[#0058be] hover:text-[#2170e4] font-bold text-sm bg-[#eff4ff] px-4 py-2 rounded-full cursor-pointer hover:scale-[1.01] transition-transform"
          >
            <span className="material-symbols-outlined text-lg font-bold">arrow_back</span>
            <span>Back to profiles</span>
          </button>

          {/* Prompt Student Header */}
          <div className="text-center space-y-2">
            <div className="w-24 h-24 rounded-full mx-auto border-4 border-white shadow-md overflow-hidden bg-slate-50">
              <img 
                src={selectedStudent.avatarUrl} 
                alt={`${selectedStudent.name} frame`} 
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-3xl font-extrabold text-[#0b1c30]">Hi {selectedStudent.name}!</h3>
            <p className="text-sm font-semibold text-slate-500 bg-slate-100 rounded-full py-1 px-4 inline-block">
              {pinError ? "❌ Code incorrect, try again!" : "🔒 Enter your secret code"}
            </p>
          </div>

          {/* PIN DOTS Indicators display */}
          <div className="flex justify-center gap-5 my-6">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className={`w-6 h-6 rounded-full border-2 transition-all duration-150 ${
                  idx < currentPin.length
                    ? 'bg-[#0058be] border-[#0058be] scale-110 shadow-sm'
                    : pinError
                    ? 'border-rose-400 bg-rose-50'
                    : 'border-[#c2c6d6] bg-white'
                }`}
              />
            ))}
          </div>

          {/* Fast code hints for sandbox playability */}
          <div className="text-center">
            <span className="text-[12px] text-slate-400 font-bold bg-slate-50 px-3 py-1 rounded-full cursor-pointer" onClick={() => setCurrentPin(selectedStudent.pin)}>
              💡 Secret PIN is: <span className="font-mono">{selectedStudent.pin}</span> (click to autofill)
            </span>
          </div>

          {/* Numerical Tactual Interactive Keypad */}
          <div className="grid grid-cols-3 gap-5 max-w-xs mx-auto">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button
                key={num}
                onClick={() => handleKeyPress(num)}
                className="w-18 h-18 text-2xl font-bold rounded-full bg-white text-[#0b1c30] flex items-center justify-center hover:bg-[#eff4ff] active:bg-[#0058be] active:text-white shadow-soft transition-colors duration-100 cursor-pointer"
              >
                {num}
              </button>
            ))}
            {/* Blank placeholder */}
            <div className="w-18 h-18 pointer-events-none" />
            <button
              onClick={() => handleKeyPress(0)}
              className="w-18 h-18 text-2xl font-bold rounded-full bg-white text-[#0b1c30] flex items-center justify-center hover:bg-[#eff4ff] active:bg-[#0058be] active:text-white shadow-soft transition-colors duration-100 cursor-pointer"
            >
              0
            </button>
            <button
              onClick={handleBackspace}
              className="w-18 h-18 text-red-500 rounded-full flex items-center justify-center hover:bg-rose-50 active:bg-rose-100 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-2xl">backspace</span>
            </button>
          </div>
        </div>
      )}

      {/* Add New Child Form modal view */}
      {isAddingChild && (
        <form 
          onSubmit={handleConfirmAddChild}
          className="w-full max-w-sm bg-white p-6 rounded-3xl border border-[#e5eeff] shadow-xl space-y-6 animate-fade-in text-left"
        >
          <h3 className="text-2xl font-bold text-[#0b1c30] text-center">Add Little Learner</h3>
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 block">Child's First Name</label>
            <input 
              type="text" 
              required
              placeholder="e.g. Samuel" 
              value={newChildName}
              onChange={(e) => setNewChildName(e.target.value)}
              className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-lg font-bold focus:border-[#0058be] focus:outline-none transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 block">Grade Level</label>
            <select
              value={newChildGrade}
              onChange={(e) => setNewChildGrade(e.target.value)}
              className="w-full border-2 border-slate-200 bg-white rounded-xl px-4 py-3 text-lg font-bold focus:border-[#0058be] focus:outline-none"
            >
              <option value="Pre-K">Pre-Kindergarten</option>
              <option value="Kindergarten">Kindergarten</option>
              <option value="Grade 1">Grade 1</option>
              <option value="Grade 2">Grade 2</option>
              <option value="Grade 3">Grade 3</option>
              <option value="Grade 4">Grade 4</option>
            </select>
          </div>

          {/* Quick instructions */}
          <p className="text-xs text-slate-500 font-semibold bg-slate-50 p-3 rounded-lg text-center leading-relaxed">
            By default, new accounts will be provisioned with a simple secret code: <span className="font-mono font-black text-[#0058be]">0000</span>
          </p>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setIsAddingChild(false)}
              className="flex-1 py-3 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl font-bold text-center cursor-pointer transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 text-white bg-[#0058be] hover:bg-[#2170e4] font-bold rounded-xl text-center cursor-pointer transition-all hover:scale-[1.01] shadow-md"
            >
              Save Child
            </button>
          </div>
        </form>
      )}

      {/* Perfect PIN Success Modal Layer */}
      {selectedStudent && showSuccessModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          {/* backdrop */}
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />

          {/* card layout */}
          <div className="relative bg-white w-full max-w-sm rounded-[2rem] shadow-2xl p-8 text-center space-y-6 animate-scale-up border border-slate-100">
            <div className="w-24 h-24 bg-[#ffdf9f] text-[#6f5100] rounded-full flex items-center justify-center mx-auto shadow-sm">
              <span className="material-symbols-outlined text-[54px]" style={{ fontVariationSettings: "'FILL' 1" }}>celebration</span>
            </div>

            <div className="space-y-2">
              <h3 className="text-3xl font-black text-[#0b1c30]">Let's Go!</h3>
              <p className="text-[#5c4300] font-bold text-base">
                Time to spell some amazing words with SpellingRobot!
              </p>
            </div>

            <button
              onClick={() => {
                setShowSuccessModal(false);
                onSelectStudent(selectedStudent);
              }}
              className="w-full py-4 bg-[#0058be] hover:bg-[#2170e4] hover:scale-[1.01] active:translate-y-0.5 text-white rounded-full font-bold text-lg shadow-md cursor-pointer transition-all"
            >
              START PLAYING
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
