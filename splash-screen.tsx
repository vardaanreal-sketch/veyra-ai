"use client"

import { useEffect, useState } from "react"
import { Heart } from "lucide-react"

interface SplashScreenProps {
  onComplete: () => void
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(onComplete, 500) // Wait for exit animation to complete
    }, 3000) // Show for 3 seconds

    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div
      className={`fixed inset-0 z-[100] bg-background flex items-center justify-center transition-all duration-500 ${
        isVisible ? "opacity-100" : "splash-exit"
      }`}
    >
      <div className={`flex items-center gap-4 ${isVisible ? "splash-animation" : ""}`}>
        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
          <Heart className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-foreground [background:linear-gradient(45deg,#ec4899,#8b5cf6)] [-webkit-background-clip:text] [background-clip:text] [-webkit-text-fill-color:transparent] [text-fill-color:transparent] supports-[not(background-clip:text)]:text-foreground">
          VEYRA AI
        </h1>
      </div>
    </div>
  )
}
