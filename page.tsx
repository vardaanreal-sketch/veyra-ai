"use client"

import { useState, useEffect, useRef } from "react"
import { ChatInput, ChatInputTextArea, ChatInputSubmit } from "@/components/ui/chat-input"
import { ChatMessage } from "@/components/chat-message"
import { SuggestionPills } from "@/components/suggestion-pills"
import { ThemeToggle } from "@/components/theme-toggle"
import { Heart, Menu } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { SplashScreen } from "@/components/splash-screen"

interface Message {
  id: string
  text: string
  isUser: boolean
  timestamp: string
}

const initialSuggestions = [
  "How do I know if I have an STI?",
  "What happens if I miss a birth control pill?",
  "What are safe sex practices?",
  "Is masturbation healthy?",
]

const followUpSuggestions = [
  "Tell me more about prevention",
  "What symptoms should I watch for?",
  "How often should I get tested?",
  "What are my contraceptive options?",
]

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [hasStartedChat, setHasStartedChat] = useState(false)
  const [showCompactMode, setShowCompactMode] = useState(false)
  const [showSplash, setShowSplash] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (messages.length > 0 && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }, [messages])

  const handleSubmit = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsLoading(true)

    if (!hasStartedChat) {
      setHasStartedChat(true)
      setTimeout(() => {
        setShowCompactMode(true)
      }, 500)
    }

    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(inputValue),
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsLoading(false)
    }, 1500)
  }

  const getAIResponse = (userInput: string): string => {
    if (userInput.toLowerCase().includes("sti") || userInput.toLowerCase().includes("std")) {
      return "STI symptoms can vary widely, but common signs include unusual discharge, burning during urination, sores, or itching. However, many STIs can be asymptomatic. Regular testing is the best way to know your status. Would you like information about testing options or specific STIs?"
    }
    if (userInput.toLowerCase().includes("birth control") || userInput.toLowerCase().includes("pill")) {
      return "If you miss one birth control pill, take it as soon as you remember, even if it means taking two pills in one day. If you miss two or more pills, use backup contraception for 7 days. The exact instructions can vary by pill type - do you know what type of birth control you're using?"
    }
    if (userInput.toLowerCase().includes("safe sex")) {
      return "Safe sex practices include using barrier methods like condoms, getting regular STI testing, communicating openly with partners about sexual health, and limiting the number of sexual partners. Condoms are highly effective at preventing most STIs when used correctly. What specific aspect would you like to know more about?"
    }
    if (userInput.toLowerCase().includes("masturbation")) {
      return "Masturbation is completely normal and healthy! It's a natural way to explore your body, relieve stress, and experience pleasure. There are no harmful physical effects from masturbation. It can actually have benefits like better sleep, reduced stress, and improved mood. Do you have any specific concerns?"
    }
    return "I'm here to provide confidential, judgment-free information about sexual health. Feel free to ask about anything - STIs, contraception, sexual wellness, or any other concerns you might have. What would you like to know more about?"
  }

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion)
  }

  const handleSplashComplete = () => {
    setShowSplash(false)
  }

  const currentSuggestions = messages.length > 0 ? followUpSuggestions : initialSuggestions

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Sidebar isOpen={sidebarOpen} onToggle={setSidebarOpen} />

      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border lg:left-64">
        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 rounded-lg hover:bg-accent">
              <Menu className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center lg:hidden">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg sm:text-xl font-semibold lg:hidden">Veyra AI</span>
          </div>
          <div className="lg:hidden">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="pt-20 lg:ml-64">
        {!hasStartedChat ? (
          <div className="flex flex-col items-center justify-center min-h-[calc(100vh-5rem)] px-4 sm:px-6">
            <div className="w-full max-w-2xl">
              <div className="text-center mb-8 sm:mb-12 animate-fade-in">
                <div className="mb-6">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-bold mb-4 text-balance">Your Private Sexual Health Guide</h1>
                  <p className="text-lg sm:text-xl text-muted-foreground mb-4 text-balance">
                    Ask anything. Safe. Confidential. Judgment-free.
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground/80 max-w-lg mx-auto text-pretty">
                    ⚠️ Veyra AI provides information for educational purposes only. It is not a substitute for
                    professional medical advice.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <SuggestionPills suggestions={currentSuggestions} onSuggestionClick={handleSuggestionClick} />

                <ChatInput
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onSubmit={handleSubmit}
                  loading={isLoading}
                  className="max-w-2xl mx-auto"
                >
                  <ChatInputTextArea placeholder="Ask me anything about sexual health..." className="text-base" />
                  <ChatInputSubmit />
                </ChatInput>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex">
            <div className="flex-1 max-w-4xl mx-auto">
              <div className="px-4 sm:px-6 py-8 pb-40">
                {messages.map((message) => (
                  <ChatMessage
                    key={message.id}
                    message={message.text}
                    isUser={message.isUser}
                    timestamp={message.timestamp}
                  />
                ))}
                {isLoading && (
                  <div className="flex gap-3 mb-6 animate-fade-in">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
                      <Heart className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>
          </div>
        )}

        {showCompactMode && (
          <div
            className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-2xl px-4 sm:px-6 fade-in lg:left-[calc(50%+8rem)]`}
          >
            <div className="space-y-6 mt-8">
              <SuggestionPills suggestions={currentSuggestions} onSuggestionClick={handleSuggestionClick} />

              <ChatInput
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onSubmit={handleSubmit}
                loading={isLoading}
                className="bg-card shadow-lg border-border"
              >
                <ChatInputTextArea placeholder="Ask Veyra AI..." className="bg-transparent" />
                <ChatInputSubmit />
              </ChatInput>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
