"use client";

import { useState, useEffect } from "react";
import UserProfile from "../../components/UserProfile";

export default function TimerPage() {
  const [time, setTime] = useState(25 * 60); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime(time => time - 1);
      }, 1000);
    } else if (time === 0) {
      setIsRunning(false);
      // Switch between work and break
      if (isBreak) {
        setTime(25 * 60); // 25 minutes work
        setIsBreak(false);
      } else {
        setTime(5 * 60); // 5 minutes break
        setIsBreak(true);
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, time, isBreak]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startTimer = () => setIsRunning(true);
  const pauseTimer = () => setIsRunning(false);
  const resetTimer = () => {
    setIsRunning(false);
    setTime(25 * 60);
    setIsBreak(false);
  };

  const quickStart = (minutes) => {
    setIsRunning(false);
    setTime(minutes * 60);
    setIsBreak(false);
    setIsRunning(true);
  };

  // Calculate egg crack progress (0 to 1)
  const getInitialTime = () => isBreak ? 5 * 60 : 25 * 60;
  const crackProgress = 1 - (time / getInitialTime());
  
  // Determine crack stage
  const getCrackStage = () => {
    if (crackProgress < 0.2) return 0;
    if (crackProgress < 0.4) return 1;
    if (crackProgress < 0.6) return 2;
    if (crackProgress < 0.8) return 3;
    return 4;
  };

  const crackStage = getCrackStage();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Header */}
      <header className="border-b border-black/[.06] dark:border-white/[.12]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-orange-300 via-pink-300 to-rose-300 shadow-lg overflow-hidden">
              <img src="/logo.jpg" alt="StudyPeach Logo" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-foreground">StudyPeach</span>
              <span className="text-xs text-black/60 dark:text-black/60 -mt-1">AI Tutoring</span>
            </div>
          </a>
          <nav className="hidden sm:flex items-center gap-6 text-sm">
            <a href="/" className="hover:opacity-80">Features</a>
            <a href="/to-do-list" className="hover:opacity-80">To-Do List</a>
            <a href="/ai-chatbot" className="hover:opacity-80">AI ChatBot</a>
            <a href="/timer" className="hover:opacity-80">Timer</a>
            <a href="/leaderboard" className="hover:opacity-80">Leaderboard</a>
          </nav>
          <UserProfile />
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mt-12 h-40 rounded-3xl bg-gradient-to-r from-rose-100/60 via-amber-100/60 to-orange-100/60 dark:from-rose-500/10 dark:via-amber-500/10 dark:to-rose-500/10 blur-2xl" />
          </div>
        </div>
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-8 sm:pt-24 sm:pb-12">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Focus Timer</h1>
          <p className="mt-3 text-sm sm:text-base text-black/70 dark:text-black/70 max-w-2xl">
            Stay focused with our Pomodoro timer. Work in focused bursts, take breaks, and boost your productivity.
          </p>
        </div>
      </section>

      {/* Timer */}
      <section className="max-w-4xl mx-auto px-6 pb-16 sm:pb-20">
        <div className="rounded-3xl border border-black/[.06] dark:border-white/[.12] bg-white/70 dark:bg-white/[.04] p-8 sm:p-12 text-center">
          {/* Animated Egg */}
          <div className="mb-8 flex justify-center">
            <div className="relative w-32 h-40 sm:w-40 sm:h-48">
              {/* Egg Shell with pulsing animation when timer is running */}
              <div className={`absolute inset-0 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full transform rotate-12 shadow-lg transition-all duration-500 ${
                isRunning ? 'animate-pulse' : ''
              }`}>
                {/* Crack lines that appear progressively */}
                {crackStage >= 1 && (
                  <div className="absolute inset-0">
                    <div className="absolute top-1/4 left-1/4 w-1 h-8 bg-amber-800/30 transform rotate-45 animate-pulse" />
                    <div className="absolute top-1/3 right-1/3 w-1 h-6 bg-amber-800/30 transform -rotate-12 animate-pulse" />
                  </div>
                )}
                {crackStage >= 2 && (
                  <div className="absolute inset-0">
                    <div className="absolute top-1/2 left-1/2 w-1 h-10 bg-amber-800/40 transform rotate-90 animate-pulse" />
                    <div className="absolute top-2/3 right-1/4 w-1 h-4 bg-amber-800/40 transform rotate-30 animate-pulse" />
                  </div>
                )}
              </div>
              
              {/* Dinosaur that grows and becomes more visible */}
              <div className="absolute inset-2 sm:inset-3 flex items-center justify-center">
                <div className={`text-4xl sm:text-5xl transform transition-all duration-700 ${
                  crackStage === 0 ? 'scale-50 opacity-30' :
                  crackStage === 1 ? 'scale-60 opacity-50' :
                  crackStage === 2 ? 'scale-75 opacity-70' :
                  crackStage === 3 ? 'scale-90 opacity-85' :
                  'scale-100 opacity-100'
                } ${isRunning ? 'animate-bounce' : ''}`}>
                  🦕
                </div>
              </div>
              
              {/* Egg pieces that fall off with enhanced animation */}
              {crackStage >= 3 && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full transform rotate-45 animate-bounce shadow-lg" />
              )}
              {crackStage >= 4 && (
                <div className="absolute -top-2 -left-1 w-8 h-8 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full transform -rotate-12 animate-bounce shadow-lg" />
              )}
              {crackStage >= 4 && (
                <div className="absolute -bottom-1 right-2 w-4 h-4 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full transform rotate-90 animate-bounce shadow-md" />
              )}
              
              {/* Glow effect when timer is running */}
              {isRunning && (
                <div className="absolute inset-0 rounded-full bg-amber-300/20 animate-ping" />
              )}
            </div>
          </div>

          {/* Timer Display */}
          <div className="mb-8">
            <div className={`text-8xl sm:text-9xl font-bold tracking-tight transition-colors duration-500 ${
              isBreak ? 'text-emerald-600' : 'text-foreground'
            } ${isRunning ? 'animate-pulse' : ''}`}>
              {formatTime(time)}
            </div>
            <div className="mt-4 text-lg font-medium text-black/70 dark:text-black/70">
              {isBreak ? 'Break Time' : 'Focus Time'}
            </div>
            {/* Progress indicator with enhanced descriptions */}
            <div className="mt-2 text-sm text-black/60 dark:text-black/60">
              {crackStage === 0 && "🥚 Egg is intact - Ready to start!"}
              {crackStage === 1 && "🔄 First cracks appear - Getting started!"}
              {crackStage === 2 && "👀 Dinosaur is peeking - Halfway there!"}
              {crackStage === 3 && "💪 Almost hatched - Keep going!"}
              {crackStage === 4 && "🎉 Ready to hatch - Almost done!"}
            </div>
          </div>

          {/* Timer Controls */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            {!isRunning ? (
              <button
                onClick={startTimer}
                className="rounded-full bg-foreground text-background px-8 py-4 font-medium text-lg hover:opacity-90 transition-all duration-200 hover:scale-105"
              >
                Start
              </button>
            ) : (
              <button
                onClick={pauseTimer}
                className="rounded-full bg-amber-500 text-white px-8 py-4 font-medium text-lg hover:opacity-90 transition-all duration-200 hover:scale-105"
              >
                Pause
              </button>
            )}
            <button
              onClick={resetTimer}
              className="rounded-full border border-black/[.08] dark:border-white/[.145] px-8 py-4 font-medium text-lg hover:bg-black/[.04] dark:hover:bg-white/[.06] transition-all duration-200 hover:scale-105"
            >
              Reset
            </button>
          </div>

          {/* Quick Start Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button
              onClick={() => quickStart(25)}
              className="rounded-xl border border-black/[.08] dark:border-white/[.145] p-4 hover:bg-black/[.04] dark:hover:bg-white/[.06] transition-all duration-200 hover:scale-105"
            >
              <div className="text-lg font-semibold">25m</div>
              <div className="text-xs text-black/60 dark:text-black/60">Focus</div>
            </button>
            <button
              onClick={() => quickStart(5)}
              className="rounded-xl border border-black/[.08] dark:border-white/[.145] p-4 hover:bg-black/[.04] dark:hover:bg-white/[.06] transition-all duration-200 hover:scale-105"
            >
              <div className="text-lg font-semibold">5m</div>
              <div className="text-xs text-black/60 dark:text-black/60">Break</div>
            </button>
            <button
              onClick={() => quickStart(45)}
              className="rounded-xl border border-black/[.08] dark:border-white/[.145] p-4 hover:bg-black/[.04] dark:hover:bg-white/[.06] transition-all duration-200 hover:scale-105"
            >
              <div className="text-lg font-semibold">45m</div>
              <div className="text-xs text-black/60 dark:text-black/60">Long Focus</div>
            </button>
            <button
              onClick={() => quickStart(15)}
              className="rounded-xl border border-black/[.08] dark:border-white/[.145] p-4 hover:bg-black/[.04] dark:hover:bg-white/[.06] transition-all duration-200 hover:scale-105"
            >
              <div className="text-lg font-semibold">15m</div>
              <div className="text-xs text-black/60 dark:text-black/60">Short</div>
            </button>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6 bg-white/70 dark:bg-white/[.04]">
            <div className="text-2xl">🎯</div>
            <h3 className="mt-3 text-lg font-semibold">Stay Focused</h3>
            <p className="mt-2 text-sm text-black/70 dark:text-black/70">
              Work in 25-minute focused sessions with 5-minute breaks.
            </p>
          </div>
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6 bg-white/70 dark:bg-white/[.04]">
            <div className="text-2xl">⏰</div>
            <h3 className="mt-3 text-lg font-semibold">Track Progress</h3>
            <p className="mt-2 text-sm text-black/70 dark:text-black/70">
              Monitor your study sessions and build consistent habits.
            </p>
          </div>
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6 bg-white/70 dark:bg-white/[.04]">
            <div className="text-2xl">🧠</div>
            <h3 className="mt-3 text-lg font-semibold">Prevent Burnout</h3>
            <p className="mt-2 text-sm text-black/70 dark:text-black/70">
              Regular breaks help maintain concentration and reduce fatigue.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <a href="/" className="text-sm hover:opacity-80">← Back to Home</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/[.06] dark:border-white/[.12]">
        <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-black/60 dark:text-black/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-orange-300 via-pink-300 to-rose-300 shadow-lg overflow-hidden">
              <img src="/logo.jpg" alt="StudyPeach Logo" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-foreground">StudyPeach</span>
              <span className="text-xs text-black/60 dark:text-black/60 -mt-1">AI Tutoring</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:opacity-80">Privacy</a>
            <a href="#" className="hover:opacity-80">Terms</a>
            <a href="mailto:hello@studypeach.com" className="hover:opacity-80">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
} 