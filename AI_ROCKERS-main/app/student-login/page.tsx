"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, BookOpen, GraduationCap, Info, Loader2, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { VoiceCommand } from "@/components/voice-command"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function StudentLoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [language, setLanguage] = useState<"en" | "hi" | "pa">("en")

  useEffect(() => {
    const storedLanguage = localStorage.getItem("preferredLanguage") as "en" | "hi" | "pa" | null
    if (storedLanguage) {
      setLanguage(storedLanguage)
    }
  }, [])
  const [isLoggingIn, setIsLoggingIn] = useState(false)
  const [loginError, setLoginError] = useState<string | null>(null)

  const translations = {
    title: {
      en: "Student Login",
      hi: "छात्र लॉगिन",
      pa: "ਵਿਦਿਆਰਥੀ ਲਾਗਇਨ",
    },
    username: {
      en: "Username",
      hi: "यूज़रनेम",
      pa: "ਯੂਜ਼ਰਨਾਮ",
    },
    password: {
      en: "Password",
      hi: "पासवर्ड",
      pa: "ਪਾਸਵਰਡ",
    },
    login: {
      en: "Login",
      hi: "लॉगिन",
      pa: "ਲਾਗਇਨ",
    },
    back: {
      en: "Back",
      hi: "वापस",
      pa: "ਵਾਪਸ",
    },
    loggingIn: {
      en: "Logging in...",
      hi: "लॉग इन हो रहा है...",
      pa: "ਲਾਗਇਨ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...",
    },
    voiceCommands: {
      en: ["Login", "Go back"],
      hi: ["लॉगिन", "वापस जाएं"],
      pa: ["ਲਾਗਇਨ", "ਵਾਪਸ ਜਾਓ"],
    },
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoggingIn(true)
    setLoginError(null)

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        router.push("/student-dashboard");
      } else {
        const data = await response.json();
        setLoginError(data.message || "Invalid username or password");
      }
    } catch (error) {
      console.error("Login error:", error);
      setLoginError("An error occurred during login. Please try again.");
    } finally {
      setIsLoggingIn(false);
    }
  }

  const handleVoiceCommand = (command: string) => {
    const lowerCommand = command.toLowerCase()

    if (lowerCommand.includes("login") || lowerCommand.includes("लॉगिन") || lowerCommand.includes("ਲਾਗਇਨ")) {
      handleLogin(new Event("submit") as any)
    }

    if (lowerCommand.includes("back") || lowerCommand.includes("वापस") || lowerCommand.includes("ਵਾਪਸ ਜਾਓ")) {
      router.push("/")
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-secondary/20 via-background to-primary/20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Link href="/" className="inline-flex items-center gap-2 text-foreground/70 hover:text-foreground mb-8">
          <ArrowLeft size={16} />
          <span>{translations.back[language]}</span>
        </Link>

        <div className="bg-white dark:bg-card rounded-2xl shadow-lg p-8 border border-border dark:border-border">
          <div className="flex flex-col items-center mb-6">
            <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
              <BookOpen size={32} className="text-secondary" />
            </div>
            <h1 className="text-2xl font-bold text-center text-foreground dark:text-foreground">{translations.title[language]}</h1>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <User size={16} className="text-secondary" />
                <label htmlFor="username" className="text-sm font-medium">
                  {translations.username[language]}
                </label>
              </div>
              <Input
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="h-14 text-lg"
                placeholder="rahul"
                disabled={isLoggingIn}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Info size={16} className="text-secondary" />
                <label htmlFor="password" className="text-sm font-medium">
                  {translations.password[language]}
                </label>
              </div>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-14 text-lg"
                placeholder="••••••••"
                disabled={isLoggingIn}
              />
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                className="w-full h-14 text-lg bg-primary hover:bg-primary/90"
                disabled={isLoggingIn}
              >
                {isLoggingIn ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    {translations.loggingIn[language]}
                  </>
                ) : (
                  translations.login[language]
                )}
              </Button>
            </div>
          </form>

          {loginError && (
            <div className="mt-4 p-3 bg-destructive/10 text-destructive rounded-md text-sm">
              {loginError}
            </div>
          )}
        </div>
      </motion.div>

      {/* Voice Command Component */}
      <VoiceCommand
        onCommand={handleVoiceCommand}
        language={language as any}
        availableCommands={translations.voiceCommands[language]}
        hideCommands={true}
      />
    </main>
  )
}