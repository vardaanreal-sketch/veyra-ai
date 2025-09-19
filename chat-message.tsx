"use client"

import { cn } from "@/lib/utils"
import { Heart } from "lucide-react"

interface ChatMessageProps {
  message: string
  isUser: boolean
  timestamp?: string
  className?: string
}

export function ChatMessage({ message, isUser, timestamp, className }: ChatMessageProps) {
  return (
    <div className={cn("flex gap-3 mb-6 animate-fade-in", className)}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
          <Heart className="w-4 h-4 text-white" />
        </div>
      )}

      <div className={cn("flex-1", isUser && "flex justify-end")}>
        {isUser ? (
          <div className="bg-gradient-to-r from-teal-500 to-emerald-500 dark:from-slate-800 dark:to-blue-600 text-white px-4 py-3 rounded-2xl max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg shadow-lg">
            {message}
          </div>
        ) : (
          <div className="space-y-1">
            <div className="bg-white border-2 border-pink-200 text-gray-800 dark:bg-black dark:border-purple-400 dark:text-white px-4 py-3 rounded-2xl leading-relaxed shadow-lg max-w-xs sm:max-w-sm md:max-w-lg lg:max-w-2xl">
              {message}
            </div>
            {timestamp && <div className="text-xs text-muted-foreground ml-4">{timestamp}</div>}
          </div>
        )}
      </div>
    </div>
  )
}
