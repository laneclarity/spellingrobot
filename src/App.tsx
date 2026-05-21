/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AppScreen, StudentProfile, WordList, ActivityItem, TestSession, TestAttemptWord } from './types';
import { initialProfiles, initialWordLists, initialActivities, initialHistorySessions, ROBOT_HEADER_LOGO } from './data';

import Header from './components/Header';
import LandingScreen from './components/LandingScreen';
import WhoIsLearning from './components/WhoIsLearning';
import ParentDashboard from './components/ParentDashboard';
import UploadSpellingList from './components/UploadSpellingList';
import AssignTest from './components/AssignTest';
import StudentReady from './components/StudentReady';
import SpellingTest from './components/SpellingTest';
import LevelComplete from './components/LevelComplete';
import ResultsSummary from './components/ResultsSummary';

export default function App() {
  // --- Persistent Storage State initialization ---
  const [profiles, setProfiles] = useState<StudentProfile[]>(() => {
    const saved = localStorage.getItem('spelling_profiles');
    return saved ? JSON.parse(saved) : initialProfiles;
  });

  const [wordLists, setWordLists] = useState<WordList[]>(() => {
    const saved = localStorage.getItem('spelling_wordlists');
    return saved ? JSON.parse(saved) : initialWordLists;
  });

  const [activities, setActivities] = useState<ActivityItem[]>(() => {
    const saved = localStorage.getItem('spelling_activities');
    return saved ? JSON.parse(saved) : initialActivities;
  });

  const [historySessions, setHistorySessions] = useState<TestSession[]>(() => {
    const saved = localStorage.getItem('spelling_history');
    return saved ? JSON.parse(saved) : initialHistorySessions;
  });

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('spelling_profiles', JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    localStorage.setItem('spelling_wordlists', JSON.stringify(wordLists));
  }, [wordLists]);

  useEffect(() => {
    localStorage.setItem('spelling_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('spelling_history', JSON.stringify(historySessions));
  }, [historySessions]);

  // --- Session controller states ---
  const [screen, setScreen] = useState<AppScreen>('LANDING');
  const [timeLeft, setTimeLeft] = useState<number>(900); // 15 mins screen timer
  
  // Actor roles states
  const [activeStudent, setActiveStudent] = useState<StudentProfile | null>(null);
  const [isParentArea, setIsParentArea] = useState<boolean>(false);
  const [assignedList, setAssignedList] = useState<WordList>(wordLists[0]);
  
  // Results view states
  const [activeSession, setActiveSession] = useState<TestSession | null>(null);
  const [resultsTargetProfile, setResultsTargetProfile] = useState<StudentProfile | null>(null);

  // Parent pin modal state
  const [showParentPin, setShowParentPin] = useState<boolean>(false);
  const [parentPinInput, setParentPinInput] = useState<string>('');
  const [parentPinError, setParentPinError] = useState<boolean>(false);

  // --- Handlers & Navigation ---

  const handleSelectStudentProfile = (student: StudentProfile) => {
    setActiveStudent(student);
    setIsParentArea(false);
    
    // Choose list assigned (default first list, or matches specific level)
    const preferredList = wordLists.find(l => l.id === 'weekly-spelling-14') || wordLists[0];
    setAssignedList(preferredList);
    setScreen('STUDENT_READY');
  };

  const handleAddChild = (name: string, grade: string) => {
    const newChild: StudentProfile = {
      id: 'student_' + Date.now(),
      name,
      avatarUrl: `https://api.dicebear.com/7.x/adventurer/svg?seed=${name}`,
      grade,
      xp: 0,
      level: 1,
      pin: '0000'
    };
    setProfiles((prev) => [...prev, newChild]);
    // Create notification log in Activities Feed
    const log: ActivityItem = {
      id: 'act_' + Date.now(),
      studentName: name,
      studentAvatar: newChild.avatarUrl,
      type: 'report',
      title: `${name} has joined SpellingRobot!`,
      timeAgo: 'Just now',
      details: `Registered profile for ${grade}.`
    };
    setActivities((prev) => [log, ...prev]);
  };

  const handleFinishTest = (attempts: TestAttemptWord[], totalTimeSeconds: number) => {
    if (!activeStudent) return;

    const correctCount = attempts.filter(a => a.isCorrect).length;
    const accuracy = Math.round((correctCount / attempts.length) * 100);

    // Format minutes/seconds
    const mins = Math.floor(totalTimeSeconds / 60);
    const secs = totalTimeSeconds % 60;
    const timeSpent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

    // Create unique results document session
    const sessionDoc: TestSession = {
      id: 'session_' + Date.now(),
      studentId: activeStudent.id,
      studentName: activeStudent.name,
      studentAvatar: activeStudent.avatarUrl,
      listId: assignedList.id,
      listTitle: assignedList.title,
      score: correctCount,
      totalWords: attempts.length,
      timeSpent,
      streak: Math.min(activeStudent.level + 1, 9), // calculate mock progression
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      accuracy,
      attempts
    };

    // Keep state records
    setHistorySessions((prev) => [sessionDoc, ...prev]);
    setActiveSession(sessionDoc);

    // Give child some XP booster
    const xpReward = correctCount * 25 + (accuracy === 100 ? 50 : 0);
    setProfiles((prev) =>
      prev.map(p => {
        if (p.id === activeStudent.id) {
          const rawXP = p.xp + xpReward;
          return {
            ...p,
            xp: rawXP,
            // Simple logic: level up every 150 XP
            level: Math.floor(rawXP / 150) + 1
          };
        }
        return p;
      })
    );

    // Push Activity timeline alert to Parents list
    const actionLog: ActivityItem = {
      id: 'act_' + Date.now(),
      studentName: activeStudent.name,
      studentAvatar: activeStudent.avatarUrl,
      type: 'completed_list',
      title: `${activeStudent.name} completed ${assignedList.title}`,
      timeAgo: 'Just now',
      details: `${correctCount} of ${attempts.length} words correct. Boosted +${xpReward} XP!`,
      score: `Score: ${correctCount}/${attempts.length}`,
      xpEarned: xpReward
    };
    setActivities((prev) => [actionLog, ...prev]);

    setScreen('LEVEL_COMPLETE');
  };

  const handleOpenParentControls = () => {
    // Reveal check codes parent validator prompt
    setParentPinInput('');
    setParentPinError(false);
    setShowParentPin(true);
  };

  const handleParentPinSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    // Default secret parenthood unlock combination is e.g. '1234'
    if (parentPinInput === '1234') {
      setShowParentPin(false);
      setIsParentArea(true);
      setActiveStudent(null);
      setScreen('PARENT_DASHBOARD');
    } else {
      setParentPinError(true);
      setParentPinInput('');
    }
  };

  const handleQuickTabSelect = (tab: 'HOME' | 'UPLOAD' | 'RESULTS' | 'SETTINGS') => {
    if (tab === 'HOME') {
      if (isParentArea) {
        setScreen('PARENT_DASHBOARD');
      } else if (activeStudent) {
        setScreen('STUDENT_READY');
      } else {
        setScreen('PROFILE_SELECT');
      }
    } else if (tab === 'UPLOAD') {
      setScreen('UPLOAD_SPELLING');
    } else if (tab === 'RESULTS') {
      // Pick last session to render results, or route back to parent progress dashboards
      const lastSession = historySessions.find(s => activeStudent ? s.studentId === activeStudent.id : true);
      if (lastSession) {
        setActiveSession(lastSession);
        setScreen('RESULTS_SUMMARY');
      } else {
        // Fallback parent controls route
        handleOpenParentControls();
      }
    } else if (tab === 'SETTINGS') {
      setScreen('PROFILE_SELECT');
      setActiveStudent(null);
      setIsParentArea(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9ff] text-[#0b1c30]">
      
      {/* 1. Speller Robots Navigation Header bar */}
      {screen !== 'LANDING' && (
        <Header 
          currentScreen={screen}
          onNavigateHome={() => {
            if (isParentArea) {
              setScreen('PARENT_DASHBOARD');
            } else if (activeStudent) {
              setScreen('STUDENT_READY');
            } else {
              setScreen('PROFILE_SELECT');
            }
          }}
          activeStudentAvatar={activeStudent?.avatarUrl}
          onNavigateParentControls={handleOpenParentControls}
          timeLeft={timeLeft}
          setTimeLeft={setTimeLeft}
        />
      )}

      {/* 2. Main content pages coordinate display canvas spacer */}
      <main className={`flex-grow ${screen !== 'LANDING' ? 'pt-16 pb-24' : ''}`}>
        
        {screen === 'LANDING' && (
          <LandingScreen 
            onSignUp={() => setScreen('PROFILE_SELECT')}
            onLogIn={() => setScreen('PROFILE_SELECT')}
          />
        )}

        {screen === 'PROFILE_SELECT' && (
          <WhoIsLearning 
            profiles={profiles}
            onSelectStudent={handleSelectStudentProfile}
            onAddChild={handleAddChild}
            onNavigateParentControls={handleOpenParentControls}
          />
        )}

        {screen === 'PARENT_DASHBOARD' && (
          <ParentDashboard 
            profiles={profiles}
            activities={activities}
            onAddChildClick={() => setScreen('PROFILE_SELECT')} // triggers Add dialogue there
            onNavigateToUploadList={() => setScreen('UPLOAD_SPELLING')}
            onNavigateToAssignTest={() => setScreen('ASSIGN_TEST')}
            onSelectStudentProfile={(student) => {
              // Find child's score summaries
              const studentLastSession = historySessions.find(s => s.studentId === student.id);
              if (studentLastSession) {
                setActiveSession(studentLastSession);
                setScreen('RESULTS_SUMMARY');
              } else {
                alert(`No sessions reports ready for ${student.name} yet. Complete a practice spelling test to see stats!`);
              }
            }}
            onViewActivityDetails={(act) => {
              const pairedSession = historySessions.find(s => s.studentName === act.studentName);
              if (pairedSession) {
                setActiveSession(pairedSession);
                setScreen('RESULTS_SUMMARY');
              }
            }}
          />
        )}

        {screen === 'UPLOAD_SPELLING' && (
          <UploadSpellingList 
            onSaveCreatedList={(freshList) => {
              setWordLists((prev) => [freshList, ...prev]);
              setAssignedList(freshList);
              setScreen('ASSIGN_TEST');
            }}
            onCancel={() => {
              if (isParentArea) {
                setScreen('PARENT_DASHBOARD');
              } else {
                setScreen('PROFILE_SELECT');
              }
            }}
          />
        )}

        {screen === 'ASSIGN_TEST' && (
          <AssignTest 
            students={profiles}
            wordLists={wordLists}
            onConfirmAssignment={(studentId, listId) => {
              const matchedStudent = profiles.find(p => p.id === studentId);
              const matchedList = wordLists.find(l => l.id === listId);
              
              if (matchedStudent && matchedList) {
                // If assigning test, simulate logging that student in immediately for rapid ease of gameplay!
                setActiveStudent(matchedStudent);
                setAssignedList(matchedList);
                setIsParentArea(false);
                setScreen('STUDENT_READY');
              } else {
                setScreen('PARENT_DASHBOARD');
              }
            }}
            onNavigateToUpload={() => setScreen('UPLOAD_SPELLING')}
            onCancel={() => {
              if (isParentArea) {
                setScreen('PARENT_DASHBOARD');
              } else {
                setScreen('PROFILE_SELECT');
              }
            }}
          />
        )}

        {screen === 'STUDENT_READY' && activeStudent && (
          <StudentReady 
            selectedStudent={activeStudent}
            assignedList={assignedList}
            onStartPractice={() => setScreen('SPELLING_TEST')}
          />
        )}

        {screen === 'SPELLING_TEST' && assignedList && (
          <SpellingTest 
            wordList={assignedList}
            onFinishTest={handleFinishTest}
            onExitTest={() => setScreen('STUDENT_READY')}
          />
        )}

        {screen === 'LEVEL_COMPLETE' && activeSession && (
          <LevelComplete 
            score={activeSession.score}
            totalWords={activeSession.totalWords}
            accuracy={activeSession.accuracy}
            timeSpentString={activeSession.timeSpent}
            onNextLevel={() => setScreen('STUDENT_READY')}
            onViewResults={() => setScreen('RESULTS_SUMMARY')}
          />
        )}

        {screen === 'RESULTS_SUMMARY' && activeSession && (
          <ResultsSummary 
            session={activeSession}
            onNavigateHome={() => {
              if (isParentArea) {
                setScreen('PARENT_DASHBOARD');
              } else if (activeStudent) {
                setScreen('STUDENT_READY');
              } else {
                setScreen('PROFILE_SELECT');
              }
            }}
            onRestartPractice={
              activeStudent 
                ? () => setScreen('SPELLING_TEST') 
                : undefined
            }
          />
        )}

      </main>

      {/* 3. PIN Code keypad overlay modal for Parental Area Access locks */}
      {showParentPin && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center px-4">
          <div 
            onClick={() => setShowParentPin(false)}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs" 
          />
          
          <form 
            onSubmit={handleParentPinSubmit}
            className="relative bg-white w-full max-w-sm rounded-3xl p-8 text-center space-y-6 border border-slate-100 shadow-2xl animate-scale-up"
          >
            <div className="w-16 h-16 bg-[#d8e2ff] text-[#0058be] rounded-full flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-[32px]">lock</span>
            </div>

            <div className="space-y-1">
              <h3 className="text-2xl font-black text-[#0b1c30]">Parental Access</h3>
              <p className="text-xs font-semibold text-slate-500">
                Type the parent PIN code helper to view dashboards.
              </p>
            </div>

            <div className="space-y-1 text-center">
              <input 
                type="password" 
                maxLength={4}
                autoFocus
                placeholder="••••"
                value={parentPinInput}
                onChange={(e) => {
                  setParentPinInput(e.target.value.replace(/\D/g, ''));
                  setParentPinError(false);
                }}
                className="text-center font-extrabold text-3xl tracking-[1.5em] font-mono border-2 border-slate-200 rounded-xl px-4 py-2 w-full max-w-[12rem] focus:border-[#0058be] focus:outline-none focus:ring-0"
              />
              
              {parentPinError ? (
                <p className="text-xs text-rose-500 font-bold mt-1">❌ Code incorrect, try pin 1234!</p>
              ) : (
                <p className="text-[10px] text-slate-400 font-bold bg-slate-50 px-3 py-1 rounded-full mt-2 inline-block">
                  💡 Sandbox Parent PIN helper is: <span className="font-mono font-black text-[#0058be]">1234</span>
                </p>
              )}
            </div>

            <div className="flex gap-4 pt-2">
              <button
                type="button"
                onClick={() => setShowParentPin(false)}
                className="flex-grow py-3 text-sm font-bold text-[#424754] bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={parentPinInput.length !== 4}
                className="flex-grow py-3 text-sm font-bold text-white bg-[#0058be] hover:bg-[#2170e4] rounded-xl cursor-pointer disabled:opacity-50 transition-colors"
              >
                Unlock
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 4. Bottom Tab bar panel system navigation (Visible screen anchors except Landing view) */}
      {screen !== 'LANDING' && (
        <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-4 pt-2 bg-white/95 backdrop-blur-md border-t border-slate-100 shadow-[0_-4px_20px_rgba(0,0,0,0.03)] rounded-t-[1.50rem] z-40 select-none">
          
          {/* Home Active tab styling */}
          <button
            onClick={() => handleQuickTabSelect('HOME')}
            className={`flex flex-col items-center justify-center p-2.5 rounded-2xl cursor-pointer transition-all ${
              screen === 'PARENT_DASHBOARD' || screen === 'STUDENT_READY'
                ? 'bg-[#eff4ff] text-[#0058be] scale-102 font-bold px-5' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: screen === 'PARENT_DASHBOARD' || screen === 'STUDENT_READY' ? "'FILL' 1" : "'FILL' 0" }}>home</span>
            <span className="text-[10px] font-black tracking-wider uppercase mt-1">Home</span>
          </button>

          {/* Upload tab styling */}
          <button
            onClick={() => handleQuickTabSelect('UPLOAD')}
            className={`flex flex-col items-center justify-center p-2.5 rounded-2xl cursor-pointer transition-all ${
              screen === 'UPLOAD_SPELLING'
                ? 'bg-[#eff4ff] text-[#0058be] scale-102 font-bold px-5' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: screen === 'UPLOAD_SPELLING' ? "'FILL' 1" : "'FILL' 0" }}>cloud_upload</span>
            <span className="text-[10px] font-black tracking-wider uppercase mt-1">Upload</span>
          </button>

          {/* Results Tab styling */}
          <button
            onClick={() => handleQuickTabSelect('RESULTS')}
            className={`flex flex-col items-center justify-center p-2.5 rounded-2xl cursor-pointer transition-all ${
              screen === 'RESULTS_SUMMARY'
                ? 'bg-[#eff4ff] text-[#0058be] scale-102 font-bold px-5' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: screen === 'RESULTS_SUMMARY' ? "'FILL' 1" : "'FILL' 0" }}>leaderboard</span>
            <span className="text-[10px] font-black tracking-wider uppercase mt-1">Results</span>
          </button>

          {/* Settings / Logouts tab styling */}
          <button
            onClick={() => handleQuickTabSelect('SETTINGS')}
            className="flex flex-col items-center justify-center p-2.5 rounded-2xl cursor-pointer text-slate-400 hover:text-slate-600"
          >
            <span className="material-symbols-outlined text-2xl">settings</span>
            <span className="text-[10px] font-black tracking-wider uppercase mt-1">Profile</span>
          </button>

        </nav>
      )}

    </div>
  );
}
