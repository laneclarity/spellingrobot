/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { WordList, WordItem, TestAttemptWord } from '../types';
import { speakWord, playSuccessSound, playErrorSound } from '../utils/speech';

interface SpellingTestProps {
  wordList: WordList;
  onFinishTest: (attempts: TestAttemptWord[], totalTimeSeconds: number) => void;
  onExitTest: () => void;
}

export default function SpellingTest({
  wordList,
  onFinishTest,
  onExitTest
}: SpellingTestProps) {
  const [currentWordIdx, setCurrentWordIdx] = useState<number>(0);
  const [userTypedValue, setUserTypedValue] = useState<string>('');
  
  // Clue hints revealed states
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showRobotHelp, setShowRobotHelp] = useState<boolean>(false);
  
  // Timing records
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const timerRef = useRef<number | null>(null);

  // Accumulator list of kids spelling attempts
  const [attempts, setAttempts] = useState<TestAttemptWord[]>([]);

  const currentWordItem: WordItem = wordList.words[currentWordIdx];

  // Speech read-out trigger whenever the word index advances
  useEffect(() => {
    if (currentWordItem) {
      // Small timeout to let screen finish transitioning
      const voiceTimeout = setTimeout(() => {
        speakWord(currentWordItem.word, currentWordItem.sentence);
      }, 500);

      // Reset clues
      setShowHint(false);
      setShowRobotHelp(false);
      setUserTypedValue('');

      return () => clearTimeout(voiceTimeout);
    }
  }, [currentWordIdx, currentWordItem]);

  // Session time tracking
  useEffect(() => {
    timerRef.current = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const handleSpeakerRepeat = () => {
    if (currentWordItem) {
      speakWord(currentWordItem.word, currentWordItem.sentence);
    }
  };

  const handleValidateAndNext = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    const inputCleaned = userTypedValue.trim();
    if (!inputCleaned) return; // avoid empty validation

    const targetCleaned = currentWordItem.word.trim();
    const isCorrect = inputCleaned.toLowerCase() === targetCleaned.toLowerCase();

    // Play tactile sound response
    if (isCorrect) {
      playSuccessSound();
    } else {
      playErrorSound();
    }

    const currentAttempt: TestAttemptWord = {
      word: targetCleaned,
      userTyped: inputCleaned,
      isCorrect,
      correctWord: targetCleaned
    };

    // Append to kids attempt list
    const updatedAttempts = [...attempts, currentAttempt];
    setAttempts(updatedAttempts);

    // Turn index increments or wrap up
    if (currentWordIdx + 1 < wordList.words.length) {
      setCurrentWordIdx((prev) => prev + 1);
    } else {
      // Completed last spelling word! Pass results upwards
      onFinishTest(updatedAttempts, elapsedSeconds);
    }
  };

  // Robot help helper: reveal the length, first and last characters as blank skeleton
  const getRobotHelpSkeleton = (word: string) => {
    if (word.length <= 2) return word;
    const array = word.split('');
    return array.map((char, index) => {
      if (index === 0) return char;
      if (index === word.length - 1) return char;
      return '_';
    }).join(' ');
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 animate-fade-in select-none pb-28 text-left">
      
      {/* Upper Progress Tracker Header bar */}
      <div className="mb-6 space-y-1.5">
        <div className="flex justify-between items-end">
          <span className="text-[11px] font-black tracking-wider text-slate-500 uppercase">
            Word Progress
          </span>
          <span className="text-xl font-bold font-mono text-[#0058be]">
            {currentWordIdx + 1} <span className="text-slate-300 font-normal">/</span> {wordList.words.length}
          </span>
        </div>

        {/* Horizontal round indicator */}
        <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden p-0.5">
          <div 
            className="h-full bg-[#0058be] rounded-full transition-all duration-300"
            style={{ width: `${((currentWordIdx + 1) / wordList.words.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Main spelling word input card canvas */}
      <form onSubmit={handleValidateAndNext}>
        <div className="bg-white rounded-[2rem] p-8 border border-[#e5eeff] shadow-sm flex flex-col items-center relative overflow-hidden text-center">
          
          {/* Faded background math/spelling canvas particles pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #005ac2 1px, transparent 0)", backgroundSize: '24px 24px' }}></div>

          {/* Glowing Speaker button frame clicker */}
          <button
            type="button"
            onClick={handleSpeakerRepeat}
            className="relative group mb-6 cursor-pointer"
            title="Hear spelling word"
          >
            <div className="absolute -inset-4 bg-[#0058be]/10 rounded-full blur-xl group-hover:bg-[#0058be]/20 transition-all"></div>
            <div className="w-20 h-20 bg-[#0058be] hover:bg-[#2170e4] hover:scale-105 active:scale-95 text-white rounded-full flex items-center justify-center shadow-lg transition-all">
              <span className="material-symbols-outlined text-[42px] font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>volume_up</span>
            </div>
          </button>

          <div className="space-y-1 mb-6">
            <h3 className="text-base font-black text-slate-700">Click to hear the word</h3>
            <p className="text-xs font-bold text-slate-400">Type what you hear below!</p>
          </div>

          {/* Spell input segment */}
          <div className="w-full relative group max-w-sm">
            <input
              type="text"
              autoFocus
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder="Type here..."
              value={userTypedValue}
              onChange={(e) => setUserTypedValue(e.target.value)}
              className="w-full text-center font-bold text-2xl md:text-3xl py-4 pb-2 bg-slate-50 focus:bg-white border-b-4 border-solid border-[#c2c6d6] focus:border-[#0058be] focus:outline-none transition-all rounded-t-xl text-[#0058be] placeholder:text-slate-300 font-sans"
            />
          </div>

          {/* CLUE TRIGGERS ROW */}
          <div className="mt-8 flex gap-3 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setShowHint(!showHint);
                setShowRobotHelp(false);
              }}
              className={`px-3 py-1.5 rounded-full border flex items-center gap-1 cursor-pointer transition-colors ${
                showHint 
                  ? 'bg-amber-100 border-amber-300 text-amber-900 shadow-sm' 
                  : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-600'
              }`}
            >
              <span className="material-symbols-outlined text-sm">lightbulb</span>
              <span>Hint</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setShowRobotHelp(!showRobotHelp);
                setShowHint(false);
              }}
              className={`px-3 py-1.5 rounded-full border flex items-center gap-1 cursor-pointer transition-colors ${
                showRobotHelp 
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-900 shadow-sm' 
                  : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-600'
              }`}
            >
              <span className="material-symbols-outlined text-sm">robot_2</span>
              <span>Robot Help</span>
            </button>
          </div>

          {/* Expandable Clues Details boxes */}
          {showHint && currentWordItem.definition && (
            <div className="mt-6 p-4 bg-amber-50 rounded-2xl border border-amber-200 text-left w-full text-xs text-[#5c4300] space-y-1 leading-normal animate-slide-down">
              <strong className="block tracking-wider uppercase opacity-80 text-[10px]">Vocabulary definition:</strong>
              <p className="font-bold">{currentWordItem.definition}</p>
            </div>
          )}

          {showRobotHelp && (
            <div className="mt-6 p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-left w-full text-xs text-[#005236] space-y-2 animate-slide-down">
              <div className="space-y-1">
                <strong className="block tracking-wider uppercase opacity-80 text-[10px]">Robot's clue skeletons:</strong>
                <p className="font-mono text-base font-black tracking-widest bg-white/60 py-1.5 px-3 rounded-lg border border-emerald-300/30 text-center">
                  {getRobotHelpSkeleton(currentWordItem.word)}
                </p>
              </div>
              <p className="text-[10px] font-bold text-slate-500 text-center leading-normal">
                Length: {currentWordItem.word.length} characters (Starts with "{currentWordItem.word[0].toUpperCase()}" and ends with "{currentWordItem.word[currentWordItem.word.length-1]}")
              </p>
            </div>
          )}

        </div>

        {/* Primary next button */}
        <div className="pt-6">
          <button
            type="submit"
            disabled={!userTypedValue.trim()}
            className="w-full py-4 bg-[#0058be] hover:bg-[#2170e4] active:translate-y-1 rounded-2xl font-bold text-white text-lg flex items-center justify-center gap-2 border-b-4 border-[#004395] active:border-transparent transition-all cursor-pointer shadow-md disabled:opacity-50 disabled:pointer-events-none disabled:active:translate-y-0 disabled:border-b-4"
          >
            <span>{currentWordIdx + 1 === wordList.words.length ? "Finish Practice" : "Next Word"}</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </form>

      {/* Exit Test Safety option */}
      <div className="text-center pt-5">
        <button
          onClick={onExitTest}
          className="text-xs font-bold text-slate-400 hover:text-slate-600 underline cursor-pointer"
        >
          Quit practice session
        </button>
      </div>

    </div>
  );
}
