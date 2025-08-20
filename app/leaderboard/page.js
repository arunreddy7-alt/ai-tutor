import UserProfile from "../../components/UserProfile";

export const metadata = {
  title: "Leaderboard — StudyPeach",
  description: "Top learners and points on StudyPeach.",
};

export default function LeaderboardPage() {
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
            <a href="/leaderboard" className="hover:opacity-80">Leaderboard</a>
            <a href="/timer" className="hover:opacity-80">Timer</a>
          </nav>
          <UserProfile />
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mt-12 h-40 rounded-3xl bg-gradient-to-r from-rose-100/60 via-amber-100/60 to-orange-100/60 dark:from-rose-500/10 dark:via-amber-500/10 dark:to-orange-500/10 blur-2xl" />
          </div>
        </div>
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-8 sm:pt-24 sm:pb-12">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Leaderboard</h1>
          <p className="mt-3 text-sm sm:text-base text-black/70 dark:text-black/70 max-w-2xl">
            Celebrate top learners. Earn points by practicing, completing lessons, and streaks.
          </p>
        </div>
      </section>

      {/* Leaderboard table */}
      <section className="max-w-6xl mx-auto px-6 pb-16 sm:pb-20">
        <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] overflow-hidden bg-white/70 dark:bg-white/[.04]">
          <div className="grid grid-cols-[64px_1fr_120px] sm:grid-cols-[80px_1fr_160px] items-center px-4 sm:px-6 py-3 text-xs sm:text-sm font-medium text-black/60 dark:text-black/60 border-b border-black/[.06] dark:border-white/[.12]">
            <div>#</div>
            <div>Student</div>
            <div className="text-right">Points</div>
          </div>
          <div className="divide-y divide-black/[.06] dark:divide-white/[.12]">
            <div className="grid grid-cols-[64px_1fr_120px] sm:grid-cols-[80px_1fr_160px] items-center px-4 sm:px-6 py-4">
              <div className="text-2xl font-bold">1</div>
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-gradient-to-br from-amber-300 via-pink-300 to-rose-300 ring-1 ring-black/5" />
                <div>
                  <div className="font-medium">Amuktha</div>
                  <div className="text-xs text-black/60 dark:text-black/60">Math • 12 day streak</div>
                </div>
              </div>
              <div className="text-right font-semibold">9,420</div>
            </div>
            <div className="grid grid-cols-[64px_1fr_120px] sm:grid-cols-[80px_1fr_160px] items-center px-4 sm:px-6 py-4">
              <div className="text-2xl font-bold">2</div>
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-gradient-to-br from-amber-200 to-rose-200 ring-1 ring-black/5" />
                <div>
                  <div className="font-medium">Lekhya</div>
                  <div className="text-xs text-black/60 dark:text-black/60">Biology • 9 day streak</div>
                </div>
              </div>
              <div className="text-right font-semibold">8,835</div>
            </div>
            <div className="grid grid-cols-[64px_1fr_120px] sm:grid-cols-[80px_1fr_160px] items-center px-4 sm:px-6 py-4">
              <div className="text-2xl font-bold">3</div>
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-gradient-to-br from-amber-100 to-rose-100 ring-1 ring-black/5" />
                <div>
                  <div className="font-medium">Joel</div>
                  <div className="text-xs text-black/60 dark:text-black/60">Physics • 7 day streak</div>
                </div>
              </div>
              <div className="text-right font-semibold">7,760</div>
            </div>
            <div className="grid grid-cols-[64px_1fr_120px] sm:grid-cols-[80px_1fr_160px] items-center px-4 sm:px-6 py-4">
              <div className="text-2xl font-bold">4</div>
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-gradient-to-br from-sky-200 to-emerald-200 ring-1 ring-black/5" />
                <div>
                  <div className="font-medium">Kshitish</div>
                  <div className="text-xs text-black/60 dark:text-black/60">Chemistry • 6 day streak</div>
                </div>
              </div>
              <div className="text-right font-semibold">6,980</div>
            </div>
            <div className="grid grid-cols-[64px_1fr_120px] sm:grid-cols-[80px_1fr_160px] items-center px-4 sm:px-6 py-4">
              <div className="text-2xl font-bold">5</div>
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-200 to-fuchsia-200 ring-1 ring-black/5" />
                <div>
                  <div className="font-medium">Rahul</div>
                  <div className="text-xs text-black/60 dark:text-black/60">Algebra • 5 day streak</div>
                </div>
              </div>
              <div className="text-right font-semibold">6,520</div>
            </div>
            <div className="grid grid-cols-[64px_1fr_120px] sm:grid-cols-[80px_1fr_160px] items-center px-4 sm:px-6 py-4">
              <div className="text-2xl font-bold">6</div>
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-gradient-to-br from-lime-200 to-amber-200 ring-1 ring-black/5" />
                <div>
                  <div className="font-medium">Ishita</div>
                  <div className="text-xs text-black/60 dark:text-black/60">English • 5 day streak</div>
                </div>
              </div>
              <div className="text-right font-semibold">6,120</div>
            </div>
            <div className="grid grid-cols-[64px_1fr_120px] sm:grid-cols-[80px_1fr_160px] items-center px-4 sm:px-6 py-4">
              <div className="text-2xl font-bold">7</div>
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-gradient-to-br from-rose-200 to-amber-100 ring-1 ring-black/5" />
                <div>
                  <div className="font-medium">Arun</div>
                  <div className="text-xs text-black/60 dark:text-black/60">CS • 3 day streak</div>
                </div>
              </div>
              <div className="text-right font-semibold">5,760</div>
            </div>
            <div className="grid grid-cols-[64px_1fr_120px] sm:grid-cols-[80px_1fr_160px] items-center px-4 sm:px-6 py-4">
              <div className="text-2xl font-bold">8</div>
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-gradient-to-br from-emerald-200 to-sky-200 ring-1 ring-black/5" />
                <div>
                  <div className="font-medium">Teju</div>
                  <div className="text-xs text-black/60 dark:text-black/60">History • 2 day streak</div>
                </div>
              </div>
              <div className="text-right font-semibold">5,110</div>
            </div>
            <div className="grid grid-cols-[64px_1fr_120px] sm:grid-cols-[80px_1fr_160px] items-center px-4 sm:px-6 py-4">
              <div className="text-2xl font-bold">9</div>
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-gradient-to-br from-fuchsia-200 to-indigo-200 ring-1 ring-black/5" />
                <div>
                  <div className="font-medium">Dev</div>
                  <div className="text-xs text-black/60 dark:text-black/60">Geometry • 2 day streak</div>
                </div>
              </div>
              <div className="text-right font-semibold">4,780</div>
            </div>
            <div className="grid grid-cols-[64px_1fr_120px] sm:grid-cols-[80px_1fr_160px] items-center px-4 sm:px-6 py-4">
              <div className="text-2xl font-bold">10</div>
              <div className="flex items-center gap-3">
                <span className="h-8 w-8 rounded-full bg-gradient-to-br from-teal-200 to-cyan-200 ring-1 ring-black/5" />
                <div>
                  <div className="font-medium">Neha</div>
                  <div className="text-xs text-black/60 dark:text-black/60">Economics • 1 day streak</div>
                </div>
              </div>
              <div className="text-right font-semibold">4,220</div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <a href="/" className="text-sm hover:opacity-80">← Back to Home</a>
          <a href="/get-started" className="rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:opacity-90">Start learning</a>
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