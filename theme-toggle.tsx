"use client"

import { useState, useEffect } from "react"
import { Sun, Moon } from "lucide-react"
import { cn } from "@/lib/utils"

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      setIsDark(true)
      document.documentElement.classList.add("dark")
    } else {
      setIsDark(false)
      document.documentElement.classList.remove("dark")
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)

    if (newTheme) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  return (
    <button
      onClick={toggleTheme}
      className="relative flex items-center gap-2 p-2 rounded-full bg-muted hover:bg-accent transition-colors duration-200"
      aria-label="Toggle theme"
    >
      {/* Sun Icon */}
      <Sun
        className={cn(
          "w-4 h-4 text-amber-500 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
          isDark ? "scale-75 rotate-90 opacity-50" : "scale-100 rotate-0 opacity-100",
        )}
      />

      {/* Toggle Switch */}
      <div className="relative w-10 h-5 bg-border rounded-full transition-colors duration-300">
        <div
          className={cn(
            "absolute top-0.5 w-4 h-4 bg-primary rounded-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
            isDark ? "left-5" : "left-0.5",
          )}
        />
      </div>

      {/* Moon Icon */}
      <Moon
        className={cn(
          "w-4 h-4 text-slate-400 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
          isDark ? "scale-100 rotate-0 opacity-100" : "scale-75 rotate-90 opacity-50",
        )}
      />
    </button>
  )
}
