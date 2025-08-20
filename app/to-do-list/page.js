"use client";

import { useState, useEffect } from "react";
import UserProfile from "../../components/UserProfile";

export default function TodoListPage() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Complete math homework", completed: false, priority: "high", subject: "Math" },
    { id: 2, text: "Read chapter 5 of history book", completed: true, priority: "medium", subject: "History" },
    { id: 3, text: "Practice chemistry problems", completed: false, priority: "high", subject: "Chemistry" },
    { id: 4, text: "Write English essay draft", completed: false, priority: "low", subject: "English" }
  ]);
  const [newTask, setNewTask] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [selectedPriority, setSelectedPriority] = useState("All");

  const subjects = ["All", "Math", "Science", "History", "English", "Physics", "Chemistry", "Biology", "Literature", "Geography"];
  const priorities = ["All", "high", "medium", "low"];

  const addTask = () => {
    if (!newTask.trim()) return;
    
    const task = {
      id: Date.now(),
      text: newTask,
      completed: false,
      priority: selectedPriority === "All" ? "medium" : selectedPriority,
      subject: selectedSubject === "All" ? "General" : selectedSubject
    };
    
    setTasks(prev => [...prev, task]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    const subjectMatch = selectedSubject === "All" || task.subject === selectedSubject;
    const priorityMatch = selectedPriority === "All" || task.priority === selectedPriority;
    return subjectMatch && priorityMatch;
  });

  const completedTasks = filteredTasks.filter(task => task.completed);
  const pendingTasks = filteredTasks.filter(task => !task.completed);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high": return "text-red-600 bg-red-100 dark:bg-red-900/20";
      case "medium": return "text-amber-600 bg-amber-100 dark:bg-amber-900/20";
      case "low": return "text-green-600 bg-green-100 dark:bg-green-900/20";
      default: return "text-gray-600 bg-gray-100 dark:bg-gray-900/20";
    }
  };

  const getSubjectColor = (subject) => {
    const colors = {
      "Math": "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300",
      "Science": "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300",
      "History": "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300",
      "English": "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300",
      "Physics": "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-300",
      "Chemistry": "bg-pink-100 text-pink-800 dark:bg-pink-900/20 dark:text-pink-300",
      "Biology": "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300",
      "Literature": "bg-rose-100 text-rose-800 dark:bg-rose-900/20 dark:text-rose-300",
      "Geography": "bg-teal-100 text-teal-800 dark:bg-teal-900/20 dark:text-teal-300",
      "General": "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300"
    };
    return colors[subject] || colors["General"];
  };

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
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">To-Do List</h1>
          <p className="mt-3 text-sm sm:text-base text-black/70 dark:text-black/70 max-w-2xl">
            Organize your study tasks, track your progress, and stay on top of your academic goals.
          </p>
        </div>
      </section>

      {/* Todo Interface */}
      <section className="max-w-4xl mx-auto px-6 pb-16 sm:pb-20">
        {/* Add Task */}
        <div className="rounded-3xl border border-black/[.06] dark:border-white/[.12] bg-white/70 dark:bg-white/[.04] p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Add New Task</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addTask()}
              placeholder="What do you need to study?"
              className="flex-1 px-4 py-3 rounded-2xl border border-black/[.08] dark:border-white/[.145] bg-white/80 dark:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-4 py-3 rounded-2xl border border-black/[.08] dark:border-white/[.145] bg-white/80 dark:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="px-4 py-3 rounded-2xl border border-black/[.08] dark:border-white/[.145] bg-white/80 dark:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              {priorities.map(priority => (
                <option key={priority} value={priority}>{priority.charAt(0).toUpperCase() + priority.slice(1)}</option>
              ))}
            </select>
            <button
              onClick={addTask}
              disabled={!newTask.trim()}
              className="px-6 py-3 rounded-2xl bg-foreground text-background font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add Task
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-4 py-2 rounded-xl border border-black/[.08] dark:border-white/[.145] bg-white/80 dark:bg-white/10 focus:outline-none"
          >
            {subjects.map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
            className="px-4 py-2 rounded-xl border border-black/[.08] dark:border-white/[.145] bg-white/80 dark:bg-white/10 focus:outline-none"
          >
            {priorities.map(priority => (
              <option key={priority} value={priority}>{priority.charAt(0).toUpperCase() + priority.slice(1)}</option>
            ))}
          </select>
        </div>

        {/* Tasks List */}
        <div className="space-y-6">
          {/* Pending Tasks */}
          {pendingTasks.length > 0 && (
            <div className="rounded-3xl border border-black/[.06] dark:border-white/[.12] bg-white/70 dark:bg-white/[.04] p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                Pending Tasks ({pendingTasks.length})
              </h3>
              <div className="space-y-3">
                {pendingTasks.map(task => (
                  <div key={task.id} className="flex items-center gap-3 p-4 rounded-2xl border border-black/[.06] dark:border-white/[.12] bg-white/50 dark:bg-white/5">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className="w-6 h-6 rounded-full bg-black dark:bg-white border-2 border-black dark:border-white hover:border-amber-500 dark:hover:border-amber-400 transition-colors"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{task.text}</p>
                      <div className="flex gap-2 mt-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSubjectColor(task.subject)}`}>
                          {task.subject}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Completed Tasks */}
          {completedTasks.length > 0 && (
            <div className="rounded-3xl border border-black/[.06] dark:border-white/[.12] bg-white/70 dark:bg-white/[.04] p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                Completed Tasks ({completedTasks.length})
              </h3>
              <div className="space-y-3">
                {completedTasks.map(task => (
                  <div key={task.id} className="flex items-center gap-3 p-4 rounded-2xl border border-black/[.06] dark:border-white/[.12] bg-white/50 dark:bg-white/5 opacity-60">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className="w-6 h-6 rounded-full bg-green-500 border-2 border-green-500 flex items-center justify-center"
                    >
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </button>
                    <div className="flex-1">
                      <p className="font-medium line-through">{task.text}</p>
                      <div className="flex gap-2 mt-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSubjectColor(task.subject)}`}>
                          {task.subject}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Empty State */}
          {filteredTasks.length === 0 && (
            <div className="rounded-3xl border border-black/[.06] dark:border-white/[.12] bg-white/70 dark:bg-white/[.04] p-12 text-center">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-lg font-semibold mb-2">No tasks found</h3>
              <p className="text-black/60 dark:text-black/60">Try adjusting your filters or add a new task to get started!</p>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6 bg-white/70 dark:bg-white/[.04] text-center">
            <div className="text-2xl font-bold text-amber-600">{tasks.filter(t => !t.completed).length}</div>
            <div className="text-sm text-black/60 dark:text-black/60">Pending Tasks</div>
          </div>
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6 bg-white/70 dark:bg-white/[.04] text-center">
            <div className="text-2xl font-bold text-green-600">{tasks.filter(t => t.completed).length}</div>
            <div className="text-sm text-black/60 dark:text-black/60">Completed Tasks</div>
          </div>
          <div className="rounded-2xl border border-black/[.06] dark:border-white/[.12] p-6 bg-white/70 dark:bg-white/[.04] text-center">
            <div className="text-2xl font-bold text-blue-600">
              {tasks.length > 0 ? Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100) : 0}%
            </div>
            <div className="text-sm text-black/60 dark:text-black/60">Completion Rate</div>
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