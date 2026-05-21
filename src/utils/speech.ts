/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export function speakWord(word: string, sentence?: string) {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    // Cancel any ongoing speaking
    window.speechSynthesis.cancel();

    // Create utterance for the word
    const utteranceWord = new SpeechSynthesisUtterance(word);
    utteranceWord.rate = 0.85; // slightly slower for children
    utteranceWord.pitch = 1.1; // slightly higher/warmer pitch for children learning

    if (sentence) {
      const utteranceSentence = new SpeechSynthesisUtterance(`... Spell the word: ${word}. ... ${sentence} ...`);
      utteranceSentence.rate = 0.9;
      utteranceSentence.pitch = 1.1;
      
      // Speak word, then speak sentence
      window.speechSynthesis.speak(utteranceWord);
      window.speechSynthesis.speak(utteranceSentence);
    } else {
      window.speechSynthesis.speak(utteranceWord);
    }
  } else {
    console.warn('Speech synthesis not supported in this browser.');
  }
}

export function playSuccessSound() {
  if (typeof window !== 'undefined' && 'AudioContext' in window) {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2); // G5
      osc.frequency.setValueAtTime(1046.5, ctx.currentTime + 0.3); // C6
      
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch (e) {
      console.error('Audio synthesizer error', e);
    }
  }
}

export function playErrorSound() {
  if (typeof window !== 'undefined' && 'AudioContext' in window) {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, ctx.currentTime); // A3
      osc.frequency.setValueAtTime(147, ctx.currentTime + 0.15); // D3
      
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } catch (e) {
      console.error('Audio synthesizer error', e);
    }
  }
}
