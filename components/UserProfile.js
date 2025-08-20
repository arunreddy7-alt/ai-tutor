"use client";

import { useState, useEffect, useRef } from "react";
import { useAuth } from "../contexts/AuthContext";
import { logOut } from "../lib/firebase";
import { useRouter } from "next/navigation";

export default function UserProfile() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSignOut = async () => {
    console.log("Sign out button clicked");
    try {
      setIsOpen(false); // Close dropdown immediately
      console.log("Calling logOut function...");
      await logOut();
      console.log("Successfully signed out, redirecting...");
      // Force a page refresh to ensure clean state
      window.location.href = "/";
    } catch (error) {
      console.error("Error signing out:", error);
      // Optionally show an error message to the user
      alert("Failed to sign out. Please try again.");
    }
  };

  if (!user) {
    return (
      <div className="hidden sm:flex items-center gap-3">
        <a href="/signin" className="text-sm hover:opacity-80">Sign in</a>
        <a
          href="/signup"
          className="text-sm rounded-full bg-foreground text-background px-4 py-2 font-medium hover:opacity-90"
        >
          Sign up
        </a>
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm hover:opacity-80"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-300 via-pink-300 to-rose-300 flex items-center justify-center text-white font-medium">
          {user.email ? user.email[0].toUpperCase() : "U"}
        </div>
        <span className="hidden sm:block">{user.email}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-2xl border border-black/[.06] dark:border-white/[.12] bg-white/90 dark:bg-white/[.08] shadow-lg backdrop-blur-sm z-50">
          <div className="p-4">
            <div className="text-sm font-medium text-black/80 dark:text-black/80 mb-2">
              {user.email}
            </div>
            <button
              onClick={handleSignOut}
              className="w-full text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl px-3 py-2 transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
} 