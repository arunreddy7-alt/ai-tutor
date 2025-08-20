import UserProfile from "../components/UserProfile";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Header */}
      <header className="border-b border-black/[.06] dark:border-white/[.12]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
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
            <div className="mt-12 h-40 rounded-3xl bg-gradient-to-r from-rose-100/60 via-amber-100/60 to-orange-100/60 dark:from-rose-500/10 dark:via-amber-500/10 dark:to-orange-500/10 blur-2xl" />
          </div>
        </div>
        <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-12 sm:pt-24 sm:pb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-black/[.08] dark:border-white/[.145] bg-white/70 dark:bg-white/5 px-3 py-1 text-xs sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Live AI tutoring, 24/7
          </div>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight">
            Your personal AI tutor for
            <span className="text-blue"> every subject</span>
          </h1>
          <p className="mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg text-black/70 dark:text-black/70">
            StudyPeach explains tough concepts step‑by‑step, generates practice questions, and keeps you motivated—with feedback tailored to how you learn.
          </p>
          
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-t border-b border-black/[.06] dark:border-white/[.12] bg-white/60 dark:bg-white/[.03]">
        <div className="max-w-6xl mx-auto px-6 py-6 sm:py-8 text-center text-sm text-black/60 dark:text-black/60">
          Loved by students, parents, and teachers worldwide
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-14 sm:py-20">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6 bg-white/70 dark:bg-white/[.04]">
            <div className="text-2xl">🍑</div>
            <h3 className="mt-3 text-lg font-semibold">Explain it like I’m 12</h3>
            <p className="mt-2 text-sm text-black/70 dark:text-black/70">
              Clear, step‑by‑step explanations in plain language, tailored to your level.
            </p>
          </div>
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6 bg-white/70 dark:bg-white/[.04]">
            <div className="text-2xl">🧠</div>
            <h3 className="mt-3 text-lg font-semibold">Practice that sticks</h3>
            <p className="mt-2 text-sm text-black/70 dark:text-black/70">
              Smart quizzes adapt to your progress so you master topics faster.
            </p>
          </div>
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6 bg-white/70 dark:bg-white/[.04]">
            <div className="text-2xl">⚡️</div>
            <h3 className="mt-3 text-lg font-semibold">Instant feedback</h3>
            <p className="mt-2 text-sm text-black/70 dark:text-black/70">
              Get hints, see worked solutions, and learn from mistakes in real time.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="max-w-6xl mx-auto px-6 pb-14 sm:pb-20">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">How it works</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6">
            <div className="text-xs font-medium text-black/60 dark:text-black/60">Step 1</div>
            <h3 className="mt-2 font-semibold">Ask anything</h3>
            <p className="mt-2 text-sm text-black/70 dark:text-black/70">Type a question or upload a problem. StudyPeach detects the topic and goals.</p>
          </div>
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6">
            <div className="text-xs font-medium text-black/60 dark:text-black/60">Step 2</div>
            <h3 className="mt-2 font-semibold">Learn by doing</h3>
            <p className="mt-2 text-sm text-black/70 dark:text-black/70">Interactive steps guide you from idea to solution—no spoon‑feeding.</p>
          </div>
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6">
            <div className="text-xs font-medium text-black/60 dark:text-black/60">Step 3</div>
            <h3 className="mt-2 font-semibold">Master and review</h3>
            <p className="mt-2 text-sm text-black/70 dark:text-black/70">Auto‑generated drills and spaced review help you retain what you learned.</p>
          </div>
        </div>
      </section>
      {/* Testimonials */}
      <section className="max-w-6xl mx-auto px-6 pb-14 sm:pb-20">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">What learners say</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6">
            <p className="text-sm text-black/80 dark:text-black/80">“I finally understand calculus. The hints felt like a real tutor guiding me.”</p>
            <div className="mt-3 text-xs text-black/60 dark:text-black/60">-Amuktha</div>
          </div>
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6">
            <p className="text-sm text-black/80 dark:text-black/80">“My son’s grades jumped a full letter. StudyPeach made practice actually fun.”</p>
            <div className="mt-3 text-xs text-black/60 dark:text-black/60">-Lekhya</div>
          </div>
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6">
            <p className="text-sm text-black/80 dark:text-black/80">“The step-by-step hints make physics problems finally click.”</p>
            <div className="mt-3 text-xs text-black/60 dark:text-black/60">-Joel</div>
          </div>
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6">
            <p className="text-sm text-black/80 dark:text-black/80">“Practice sets adapt to me and save so much time.”</p>
            <div className="mt-3 text-xs text-black/60 dark:text-black/60">-Kshitish</div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="get-started" className="relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="mx-auto max-w-6xl px-6">
            <div className="h-40 rounded-3xl bg-gradient-to-r from-orange-100/60 via-amber-100/60 to-rose-100/60 dark:from-orange-500/10 dark:via-amber-500/10 dark:to-rose-500/10 blur-2xl" />
          </div>
        </div>
        <div className="relative max-w-6xl mx-auto px-6 pb-20">
          <div className="rounded-3xl border border-black/[.06] dark:border-white/[.12] bg-white/70 dark:bg-white/[.04] p-8 sm:p-12 text-center">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">Ready to learn smarter?</h3>
            <p className="mt-3 text-sm sm:text-base text-black/70 dark:text-black/70">Join thousands of students leveling up with their AI tutor.</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a href="/signup" className="rounded-full bg-foreground text-background px-6 py-3 font-medium text-sm sm:text-base hover:opacity-90">Create your free account</a>
            </div>
          </div>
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