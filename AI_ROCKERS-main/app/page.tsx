"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ArrowRight, BookOpen, School, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { LanguageSelector } from "@/components/language-selector"
import Link from "next/link"
import dynamic from "next/dynamic"

const ReviewsSection = dynamic(() =>
  import("@/components/reviews/reviews-section").then((mod) => mod.ReviewsSection)
)
const VoiceCommand = dynamic(() =>
  import("@/components/voice-command").then((mod) => mod.VoiceCommand)
)

export default function LandingPage() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [language, setLanguage] = useState<"en" | "hi" | "pa">(() => {
    if (typeof window !== "undefined") {
      const storedLanguage = localStorage.getItem("preferredLanguage") as "en" | "hi" | "pa" | null
      return storedLanguage || "en"
    }
    return "en"
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleLanguageChange = (newLanguage: "en" | "hi" | "pa") => {
    setLanguage(newLanguage)
    if (typeof window !== "undefined") {
      localStorage.setItem("preferredLanguage", newLanguage)
    }
  }

  const translations = {
    title: {
      en: "VidyAI++",
      hi: "विद्या AI++",
      pa: "ਵਿਦਿਆ AI++",
    },
    subtitle: {
      en: "Voice-First Learning for Everyone",
      hi: "सभी के लिए आवाज-पहले सीखना",
      pa: "ਸਾਰਿਆਂ ਲਈ ਵੌਇਸ-ਫਸਟ ਲਰਨਿੰਗ",
    },
    studentLogin: {
      en: "Student Login",
      hi: "छात्र लॉगिन",
      pa: "ਵਿਦਿਆਰਥੀ ਲਾਗਿਨ",
    },
    schoolLogin: {
      en: "School Portal",
      hi: "स्कूल पोर्टल",
      pa: "ਸਕੂਲ ਪੋਰਟਲ",
    },
    demoLogin: {
      en: "Try Demo",
      hi: "डेमो आज़माएं",
      pa: "ਡੈਮੋ ਅਜ਼ਮਾਓ",
    },
    voiceCommands: {
      en: ["Student login", "School portal", "Try demo"],
      hi: ["छात्र लॉगिन", "स्कूल पोर्टल", "डेमो आज़माएं"],
      pa: ["ਵਿਦਿਆਰਥੀ ਲਾਗਿਨ", "ਸਕੂਲ ਪੋਰਟਲ", "ਡੈਮੋ ਅਜ਼ਮਾਓ"],
    },
  }

  const handleVoiceCommand = (command: string) => {
    const studentCommands = [
      translations.studentLogin.en.toLowerCase(),
      translations.studentLogin.hi.toLowerCase(),
      translations.studentLogin.pa.toLowerCase(),
    ]

    const schoolCommands = [
      translations.schoolLogin.en.toLowerCase(),
      translations.schoolLogin.hi.toLowerCase(),
      translations.schoolLogin.pa.toLowerCase(),
    ]

    const demoCommands = [
      translations.demoLogin.en.toLowerCase(),
      translations.demoLogin.hi.toLowerCase(),
      translations.demoLogin.pa.toLowerCase(),
    ]

    const lowerCommand = command.toLowerCase()

    if (studentCommands.includes(lowerCommand)) {
      window.location.href = "/student-login"
    } else if (schoolCommands.includes(lowerCommand)) {
      window.location.href = "/school-login"
    } else if (demoCommands.includes(lowerCommand)) {
      window.location.href = "/student-login"
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-background via-background to-accent/10">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl flex flex-col items-center gap-12 text-center"
      >
        {/* Logo and Title */}
        <div className="flex flex-col items-center gap-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-28 h-28 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-5xl font-bold mb-4 shadow-lg"
          >
            V+
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            {translations.title[language]}
          </h1>
          <p className="text-2xl md:text-3xl text-foreground/80 mt-2">{translations.subtitle[language]}</p>
        </div>

        {/* Language Selector and Theme Toggle */}
        <div className="flex items-center gap-4">
          <LanguageSelector onLanguageChange={handleLanguageChange} initialLanguage={language} />
          {mounted && (
            <Button
              variant="outline"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full shadow-sm"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              <span className="sr-only">Toggle theme</span>
            </Button>
          )}
        </div>

        {/* Login Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mt-8">
          <Link href="/student-login" passHref>
            <motion.div
              whileHover={{ scale: 1.03, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="flex flex-col items-center gap-6 p-8 rounded-2xl bg-card text-foreground shadow-xl border border-transparent dark:border-primary/20 hover:border-primary/50 transition-all duration-300 cursor-pointer"
            >
              <div className="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center">
                <BookOpen size={40} className="text-secondary" />
              </div>
              <h2 className="text-2xl font-bold">{translations.studentLogin[language]}</h2>
              <Button size="lg" className="mt-2 bg-secondary hover:bg-secondary/90 shadow-lg">
                <ArrowRight className="mr-2 h-5 w-5" /> {translations.studentLogin[language]}
              </Button>
            </motion.div>
          </Link>

          <Link href="/school-login" passHref>
            <motion.div
              whileHover={{ scale: 1.03, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="flex flex-col items-center gap-6 p-8 rounded-2xl bg-card text-foreground shadow-xl border border-transparent dark:border-highlight/20 hover:border-highlight/50 transition-all duration-300 cursor-pointer"
            >
              <div className="w-20 h-20 rounded-full bg-highlight/20 flex items-center justify-center">
                <School size={40} className="text-highlight" />
              </div>
              <h2 className="text-2xl font-bold">{translations.schoolLogin[language]}</h2>
              <Button size="lg" className="mt-2 bg-highlight hover:bg-highlight/90 shadow-lg">
                <ArrowRight className="mr-2 h-5 w-5" /> {translations.schoolLogin[language]}
              </Button>
            </motion.div>
          </Link>
        </div>


      </motion.div>

      {/* Reviews Section */}
      <ReviewsSection
        title={language === "en" ? "What Our Users Say" : language === "hi" ? "हमारे उपयोगकर्ता क्या कहते हैं" : "ਸਾਡੇ ਉਪਭੋਗਤਾ ਕੀ ਕਹਿੰਦੇ ਹਨ"}
        subtitle={language === "en" ? "Read reviews from students, teachers, and parents" : language === "hi" ? "छात्रों, शिक्षकों और अभिभावकों की समीक्षाएँ पढ़ें" : "ਵਿਦਿਆਰਥੀਆਂ, ਅਧਿਆਪਕਾਂ ਅਤੇ ਮਾਪਿਆਂ ਦੀਆਂ ਸਮੀਖਿਆਵਾਂ ਪੜ੍ਹੋ"}
        language={language}
      />

      {/* Voice Command Component */}
      <VoiceCommand
        onCommand={handleVoiceCommand}
        language={language}
        availableCommands={translations.voiceCommands[language]}
        hideCommands={true}
      />
    </main>
  )
}
