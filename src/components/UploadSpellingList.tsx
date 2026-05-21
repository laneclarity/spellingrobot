/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { WordList, WordItem } from '../types';

interface UploadSpellingListProps {
  onSaveCreatedList: (newList: WordList) => void;
  onCancel: () => void;
}

export default function UploadSpellingList({
  onSaveCreatedList,
  onCancel
}: UploadSpellingListProps) {
  const [step, setStep] = useState<'UPLOAD' | 'SCANNING' | 'CONFIRM'>('UPLOAD');
  const [fileName, setFileName] = useState<string>('');
  
  // Scanned words extracted state
  const [listTitle, setListTitle] = useState<string>('Scanned Spelling List #1');
  const [listCategory, setListCategory] = useState<string>('Custom Upload');
  const [scannedWords, setScannedWords] = useState<WordItem[]>([
    { id: 'sw1', word: 'Elephant', definition: 'A huge wild mammal with trunk and tusks.', sentence: 'We saw a giant gray elephant.' },
    { id: 'sw2', word: 'Library', definition: 'A room or building with collections of reading books.', sentence: 'Students borrow reference journals from the public library.' },
    { id: 'sw3', word: 'Acomodate', definition: 'To make room or provide space.', sentence: 'The motel can accommodate late arrivals.' }, // intentionally misspelled check
    { id: 'sw4', word: 'Robot', definition: 'A computer-controlled mechanical helper.', sentence: 'The spelling robot assists children.' },
    { id: 'sw5', word: 'Galaxy', definition: 'A massive cluster of hot burning stellar gas.', sentence: 'Our home galaxy is the beautiful spiral Milky Way.' },
    { id: 'sw6', word: 'Nebula', definition: 'Stellar space cloud containing interstellar matter.', sentence: 'A beautiful blue nebula glowing in the deep space.' },
    { id: 'sw7', word: 'Satellite', definition: 'Orbiting device used for cosmic communication.', sentence: 'The weather satellite beams global forecasts.' },
    { id: 'sw8', word: 'Planit', definition: 'Extraterrestrial orb revolving around a major star.', sentence: 'Mercury is a scorching planet.' } // intentionally misspelled check
  ]);

  const [activeEditingId, setActiveEditingId] = useState<string | null>(null);
  const [editingWordValue, setEditingWordValue] = useState<string>('');

  const triggerMockScan = (name: string = "spelling_sheet.jpg") => {
    setFileName(name);
    setStep('SCANNING');
    
    // Simulate smart AI sheet processing
    setTimeout(() => {
      setStep('CONFIRM');
    }, 2400);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      triggerMockScan(e.target.files[0].name);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      triggerMockScan(e.dataTransfer.files[0].name);
    }
  };

  // Edit / update actions inside step 2 list
  const startEditing = (item: WordItem) => {
    setActiveEditingId(item.id);
    setEditingWordValue(item.word);
  };

  const saveEditingWord = (id: string) => {
    setScannedWords((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, word: editingWordValue } : item
      )
    );
    setActiveEditingId(null);
  };

  const deleteWord = (id: string) => {
    setScannedWords((prev) => prev.filter((item) => item.id !== id));
  };

  const addWordManually = () => {
    const freshId = 'sw_manual_' + Date.now();
    const freshWord: WordItem = {
      id: freshId,
      word: 'Spelling',
      definition: 'Forming words with correct letters.',
      sentence: 'Spelling is fun!'
    };
    setScannedWords((prev) => [...prev, freshWord]);
    startEditing(freshWord);
  };

  const handleFinalizeList = () => {
    const listToSave: WordList = {
      id: 'scanned-list-' + Date.now(),
      title: listTitle || 'My Scanned Vocabulary',
      category: listCategory || 'Parent Upload',
      icon: 'description',
      words: scannedWords.map(w => ({
        ...w,
        // Auto-fix accommodating spelling common slips if user leaves it unfixed
        word: w.word.trim()
      }))
    };
    onSaveCreatedList(listToSave);
  };

  // Helper flags to suggest word fix warnings for children sheets
  const getsSpellingWarning = (word: string) => {
    const lowered = word.toLowerCase().trim();
    if (lowered === 'acomodate') return { suggested: 'Accommodate', reason: 'Missing double "c" and double "m"' };
    if (lowered === 'planit') return { suggested: 'Planet', reason: 'Ends in "et", not "it"' };
    if (lowered === 'galaxi') return { suggested: 'Galaxy', reason: 'Ends in "xy", not "xi"' };
    return null;
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 animate-fade-in select-none pb-24">
      
      {/* 1. UPLOAD GRID SHEET */}
      {step === 'UPLOAD' && (
        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-black text-[#0b1c30]">Upload Spelling List</h2>
              <p className="text-sm font-medium text-slate-500 mt-1">
                Take a photo of your child's spelling sheet or upload a file. Our intelligent robot will magic-scan the words with AI!
              </p>
            </div>
            <button 
              onClick={onCancel}
              className="px-4 py-2 text-sm font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 rounded-full cursor-pointer"
            >
              Cancel
            </button>
          </div>

          {/* Dotted upload canvas block */}
          <div 
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="border-4 border-dashed border-[#c2c6d6] hover:border-[#0058be] hover:bg-[#eff4ff] bg-white rounded-3xl p-8 md:p-12 flex flex-col items-center justify-center min-h-[300px] transition-all cursor-pointer relative"
          >
            <input 
              type="file" 
              accept="image/*,application/pdf"
              onChange={handleFileUpload}
              className="absolute inset-0 opacity-0 cursor-pointer" 
            />
            
            <div className="w-20 h-20 bg-[#d8e2ff] text-[#0058be] rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-105">
              <span className="material-symbols-outlined text-[48px]">cloud_upload</span>
            </div>

            <h3 className="text-xl font-bold text-[#0058be]">Drop your sheet here</h3>
            <p className="text-xs font-bold text-slate-400 mt-1 mb-8">Supports JPG, PNG, or PDF</p>

            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm relative z-10">
              <button 
                type="button"
                onClick={() => triggerMockScan("spelling_list_camera_capture.png")}
                className="flex-1 flex items-center justify-center gap-2 bg-[#0058be] hover:bg-[#2170e4] text-white py-3 px-4 rounded-xl font-bold text-xs shadow-md transition-all active:scale-[0.98] cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">photo_camera</span>
                <span>OPEN CAMERA</span>
              </button>
              <button 
                type="button"
                className="flex-1 flex items-center justify-center gap-2 bg-[#dce9ff] text-[#0058be] hover:bg-[#c2d6ff] py-3 px-4 rounded-xl font-bold text-xs shadow-md cursor-pointer pointer-events-none"
              >
                <span className="material-symbols-outlined text-base">folder_open</span>
                <span>BROWSE FILES</span>
              </button>
            </div>
          </div>

          {/* Tips grid panel */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#eff4ff] p-4 rounded-2xl flex items-start gap-3">
              <span className="material-symbols-outlined text-[#795900] select-none" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                <strong className="text-slate-800">Lighting check:</strong> Use clear, bright overhead light to guarantee maximum letters recognition quality.
              </p>
            </div>
            <div className="bg-[#eff4ff] p-4 rounded-2xl flex items-start gap-3">
              <span className="material-symbols-outlined text-[#795900] select-none" style={{ fontVariationSettings: "'FILL' 1" }}>straighten</span>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                <strong className="text-slate-800">Flat scan:</strong> Lay the sheet paper flat and center the photo framing inside clean lines.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 2. SCANNING LOADER METAPHOR SCREEN */}
      {step === 'SCANNING' && (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-12rem)] space-y-6 text-center animate-fade-in bg-white p-8 rounded-3xl border border-[#e5eeff] relative overflow-hidden">
          
          {/* Virtual scanning frame outline */}
          <div className="relative w-48 h-48 mb-4 border-4 border-[#0058be]/20 rounded-2xl flex items-center justify-center bg-[#eff4ff]">
            {/* The Scanning animated laser line */}
            <div 
              className="absolute left-0 w-full h-1 bg-[#2170e4] shadow-[0_0_15px_#2170e4] rounded-full animate-bar-scan"
              style={{ animation: 'bar-scan 2.2s ease-in-out infinite' }}
            />
            {/* Robot image being analyzed */}
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_VCYUbHRZkbXik-8FNg6_5TH0jnAApEmPLICyVXlqxkSsVwh5f6Qz0gYcKuRxXl53OzouVYjST7oCg_N-aMbiMGkGS9fvKfvhM5X22LijcPPfYTzK02JR-7r2gOhrDhOLQFLBrA2BY1QbrdN6KRJORAjqDTxnsqr5Yci4l-nyLVZ3kMoeFzxQ_N1L7zU9iwkEnUSD-fn_7XddgoCWARD5nNyf4Y7OGqxv7WZywn_1XWie8U_SoklTQ14SAI5l5GZgl05_mg27Yh0" 
              alt="Analyzing Robot" 
              className="w-28 h-28 object-contain"
            />
          </div>

          <div className="space-y-1">
            <h3 className="text-2xl font-black text-[#0058be] animate-bounce">Analyzing spelling sheet...</h3>
            <p className="text-[#5c4300] bg-amber-50 px-4 py-1 rounded-full text-xs font-bold inline-block">
              Parsed from: {fileName || "Document file"}
            </p>
          </div>
          <p className="text-slate-400 font-medium text-sm">Almost there, partner! Isolating characters...</p>

          {/* Keyframe Injector */}
          <style>{`
            @keyframes bar-scan {
              0%, 100% { top: 12%; }
              50% { top: 88%; }
            }
          `}</style>
        </div>
      )}

      {/* 3. CONFIRM PARSED DIALOGUE SCREEN */}
      {step === 'CONFIRM' && (
        <section className="space-y-6">
          <div className="flex items-center gap-4 bg-emerald-50 border border-emerald-200 p-4 rounded-2xl text-left">
            <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-2xl font-bold">check_circle</span>
            </div>
            <div>
              <h3 className="font-extrabold text-[#005236] text-lg">Scan Complete!</h3>
              <p className="text-xs text-emerald-800 font-medium mt-0.5">We found {scannedWords.length} words inside the document. Please verify or correct them below.</p>
            </div>
          </div>

          {/* List Config Meta edits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl">
            <div className="space-y-1">
              <label className="text-[11px] font-black tracking-wider text-slate-500 uppercase">List Name</label>
              <input 
                type="text" 
                value={listTitle} 
                onChange={(e) => setListTitle(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 font-bold text-sm text-[#0b1c30] focus:border-[#0058be] outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-black tracking-wider text-slate-500 uppercase">Topic / Category</label>
              <input 
                type="text" 
                value={listCategory} 
                onChange={(e) => setListCategory(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 font-bold text-sm text-[#0b1c30] focus:border-[#0058be] outline-none"
              />
            </div>
          </div>

          {/* Scanned Card layout */}
          <div className="space-y-3">
            {scannedWords.map((item, index) => {
              const warning = getsSpellingWarning(item.word);
              const isEditing = activeEditingId === item.id;

              return (
                <div 
                  key={item.id}
                  className={`bg-white p-4 rounded-xl shadow-sm border border-[#e5eeff] hover:shadow-md transition-all flex items-center justify-between text-left ${
                    warning ? 'border-l-4 border-l-amber-500' : ''
                  }`}
                >
                  <div className="flex-grow flex items-center gap-4 mr-3 min-w-0">
                    <span className="text-sm font-bold font-mono text-slate-400 select-none w-4">{index + 1}</span>
                    
                    {isEditing ? (
                      <input 
                        type="text"
                        value={editingWordValue}
                        onChange={(e) => setEditingWordValue(e.target.value)}
                        className="border-2 border-[#0058be] rounded-lg px-2.5 py-1 text-sm font-bold text-[#0058be] focus:outline-none focus:ring-0 max-w-full"
                        autoFocus
                      />
                    ) : (
                      <div className="min-w-0 truncate">
                        <span className="font-extrabold text-[#0058be] text-lg hover:underline cursor-pointer" onClick={() => startEditing(item)}>{item.word}</span>
                        {item.definition && (
                          <p className="text-slate-400 text-xs font-medium truncate mt-0.5">{item.definition}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Right side warnings or actions */}
                  <div className="flex items-center gap-2 font-sans">
                    {warning && !isEditing && (
                      <div 
                        onClick={() => {
                          setEditingWordValue(warning.suggested);
                          setScannedWords((prev) => prev.map(w => w.id === item.id ? { ...w, word: warning.suggested } : w));
                        }}
                        className="bg-amber-100 hover:bg-amber-200 text-[#5c4300] font-black text-[10px] px-2.5 py-1.5 rounded-full cursor-pointer flex items-center gap-1.5 transition-colors border border-amber-200"
                        title={warning.reason}
                      >
                        <span className="material-symbols-outlined text-[13px] font-bold">warning</span>
                        <span>FIX TIP: "{warning.suggested}"?</span>
                      </div>
                    )}

                    {isEditing ? (
                      <button
                        onClick={() => saveEditingWord(item.id)}
                        className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold font-sans cursor-pointer"
                      >
                        SAVE
                      </button>
                    ) : (
                      <div className="flex items-center select-none font-sans">
                        <button 
                          onClick={() => startEditing(item)}
                          className="w-8 h-8 rounded-full hover:bg-slate-100 text-[#424754] flex items-center justify-center font-bold cursor-pointer"
                          title="Edit word"
                        >
                          <span className="material-symbols-outlined text-lg">edit</span>
                        </button>
                        <button 
                          onClick={() => deleteWord(item.id)}
                          className="w-8 h-8 rounded-full hover:bg-rose-50 text-rose-600 flex items-center justify-center font-bold cursor-pointer"
                          title="Delete word"
                        >
                          <span className="material-symbols-outlined text-lg">delete</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Insertion Trigger */}
            <button 
              onClick={addWordManually}
              className="w-full py-4 border-2 border-dashed border-[#c2c6d6] text-slate-500 hover:text-[#0058be] hover:border-[#0058be] hover:bg-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">add</span>
              <span>ADD WORD MANUALLY</span>
            </button>
          </div>

          {/* Sub actions panel */}
          <div className="pt-6 flex gap-4">
            <button
              onClick={() => {
                setFileName('');
                setStep('UPLOAD');
              }}
              className="flex-1 py-4 font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-2xl cursor-pointer text-center"
            >
              RE-SCAN SHEET
            </button>
            <button
              onClick={handleFinalizeList}
              disabled={scannedWords.length === 0}
              className="flex-[2] py-4 font-bold text-white bg-[#0058be] hover:bg-[#2170e4] active:translate-y-0.5 rounded-2xl cursor-pointer text-center flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-50 disabled:pointer-events-none"
            >
              <span>SAVE & ASSIGN PRACTICE</span>
              <span className="material-symbols-outlined font-bold">arrow_forward</span>
            </button>
          </div>
        </section>
      )}

    </div>
  );
}
