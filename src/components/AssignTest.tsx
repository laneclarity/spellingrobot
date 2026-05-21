/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { StudentProfile, WordList } from '../types';

interface AssignTestProps {
  students: StudentProfile[];
  wordLists: WordList[];
  onConfirmAssignment: (studentId: string, listId: string) => void;
  onNavigateToUpload: () => void;
  onCancel: () => void;
}

export default function AssignTest({
  students,
  wordLists,
  onConfirmAssignment,
  onNavigateToUpload,
  onCancel
}: AssignTestProps) {
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[0]?.id || '');
  const [selectedListId, setSelectedListId] = useState<string>(wordLists[0]?.id || '');
  
  // Simulated assignment loader state
  const [submitStatus, setSubmitStatus] = useState<'IDLE' | 'ASSIGNING' | 'SUCCESS'>('IDLE');

  const handleSelection = (studentId: string) => {
    setSelectedStudentId(studentId);
  };

  const handleListToggle = (listId: string) => {
    setSelectedListId(listId);
  };

  const handleSubmit = () => {
    if (selectedStudentId && selectedListId) {
      setSubmitStatus('ASSIGNING');
      
      setTimeout(() => {
        setSubmitStatus('SUCCESS');
        setTimeout(() => {
          onConfirmAssignment(selectedStudentId, selectedListId);
          setSubmitStatus('IDLE');
        }, 1500);
      }, 1200);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 animate-fade-in select-none pb-24 text-left">
      
      {/* Upper header action area */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-black text-[#0b1c30]">Assign Test</h2>
        <button 
          onClick={onCancel}
          className="px-4 py-2 text-sm font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 rounded-full cursor-pointer font-sans"
        >
          Back
        </button>
      </div>

      {/* STEP 1: CHOOSE STUDENT */}
      <section className="mb-8 bg-white p-6 rounded-3xl border border-[#e5eeff] shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-extrabold text-[#0b1c30] text-lg">Assign to Student</h3>
          <span className="text-xs bg-[#eff4ff] text-[#0058be] px-3 py-1 rounded-full font-bold">Step 1 of 2</span>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
          {students.map((std) => {
            const isSelected = std.id === selectedStudentId;
            return (
              <button
                key={std.id}
                type="button"
                onClick={() => handleSelection(std.id)}
                className={`flex-shrink-0 flex flex-col items-center gap-2 p-4 rounded-2xl transition-all border-2 text-center cursor-pointer min-w-[7rem] ${
                  isSelected 
                    ? 'bg-[#eff4ff] border-[#0058be] scale-102 shadow-sm' 
                    : 'bg-slate-50 border-transparent hover:bg-slate-100'
                }`}
              >
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-sm bg-slate-100">
                  <img src={std.avatarUrl} alt={std.name} className="w-full h-full object-cover" />
                </div>
                <span className={`text-sm font-bold ${isSelected ? 'text-[#0058be]' : 'text-slate-600'}`}>{std.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* STEP 2: SELECT WORD LIST */}
      <section className="mb-8 bg-white p-6 rounded-3xl border border-[#e5eeff] shadow-sm space-y-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-extrabold text-[#0b1c30] text-lg">Select Word List</h3>
          <span className="text-xs bg-[#eff4ff] text-[#0058be] px-3 py-1 rounded-full font-bold">Step 2 of 2</span>
        </div>

        <div className="space-y-3">
          {wordLists.map((list) => {
            const isSelected = list.id === selectedListId;
            
            // Icon color mappings
            const iconBg = list.id === 'weekly-spelling-14' 
              ? 'bg-[#ffdf9f] text-[#6f5100]' 
              : list.id === 'sight-words-3' 
              ? 'bg-emerald-100 text-emerald-800' 
              : 'bg-[#d8e2ff] text-[#0058be]';

            return (
              <div
                key={list.id}
                onClick={() => handleListToggle(list.id)}
                className={`p-4 rounded-xl border-2 hover:border-[#0058be]/40 shadow-soft cursor-pointer transition-all flex items-center justify-between text-left ${
                  isSelected 
                    ? 'border-[#0058be] bg-[#eff4ff]' 
                    : 'border-transparent bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${iconBg}`}>
                    <span className="material-symbols-outlined text-[24px]">
                      {list.id === 'weekly-spelling-14' ? 'description' : list.id === 'sight-words-3' ? 'history_edu' : 'science'}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-[#0b1c30] text-base">{list.title}</h4>
                    <span className="text-xs font-bold text-slate-500">{list.words.length} Words • {list.category}</span>
                  </div>
                </div>

                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  isSelected ? 'border-[#0058be] bg-[#0058be] text-white' : 'border-slate-300 bg-white'
                }`}>
                  {isSelected && (
                    <span className="material-symbols-outlined text-[15px] font-bold">check</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Upload New list toggle widget shortcut */}
        <button
          onClick={onNavigateToUpload}
          className="w-full py-4 bg-slate-50 hover:bg-slate-100 border-2 border-dashed border-[#c2c6d6] text-slate-500 hover:text-[#0058be] hover:border-[#0058be] rounded-2xl font-bold text-xs flex items-center justify-center gap-2 mt-4 cursor-pointer transition-all"
        >
          <span className="material-symbols-outlined text-lg">add_photo_alternate</span>
          <span>Upload New Vocabulary List</span>
        </button>
      </section>

      {/* Confirmation Actions */}
      <div className="pt-2">
        {submitStatus === 'IDLE' && (
          <button
            onClick={handleSubmit}
            className="w-full py-4.5 rounded-2xl font-bold text-lg text-white bg-[#0058be] hover:bg-[#2170e4] active:translate-y-0.5 shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <span className="material-symbols-outlined font-semibold">assignment_turned_in</span>
            <span>Confirm Assignment</span>
          </button>
        )}

        {submitStatus === 'ASSIGNING' && (
          <button
            disabled
            className="w-full py-4.5 rounded-2xl font-bold text-lg text-white bg-[#2170e4] opacity-80 flex items-center justify-center gap-3 animate-pulse"
          >
            <span className="material-symbols-outlined animate-spin text-xl">sync</span>
            <span>Assigning Homework...</span>
          </button>
        )}

        {submitStatus === 'SUCCESS' && (
          <button
            disabled
            className="w-full py-4.5 rounded-2xl font-bold text-lg text-white bg-emerald-600 flex items-center justify-center gap-2 shadow-inner scale-102 transition-all duration-300 animate-scale-up"
          >
            <span className="material-symbols-outlined text-xl">check_circle</span>
            <span>Assigned successfully!</span>
          </button>
        )}
      </div>

    </div>
  );
}
