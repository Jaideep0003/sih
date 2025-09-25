"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { X, Copy, Check, Key, User, School, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface StudentCredentialsDialogProps {
  student: {
    id: string
    name: string
    class: string
    rollNumber: string
    username: string
    password?: string
  }
  onClose: () => void
  language?: "en" | "hi" | "te" | "pa"
}

export function StudentCredentialsDialog({
  student,
  onClose,
  language = "en"
}: StudentCredentialsDialogProps) {
  const [usernameCopied, setUsernameCopied] = useState(false)
  const [passwordCopied, setPasswordCopied] = useState(false)
  
  const translations = {
    title: {
      en: "Student Login Credentials",
      hi: "छात्र लॉगिन क्रेडेंशियल्स",
      te: "విద్యార్థి లాగిన్ క్రెడెన్షియల్స్",
      pa: "ਵਿਦਿਆਰਥੀ ਲਾਗਇਨ ਪ੍ਰਮਾਣ ਪੱਤਰ",
    },
    subtitle: {
      en: "Please save these credentials for the student to login",
      hi: "कृपया छात्र के लॉगिन के लिए इन क्रेडेंशियल्स को सहेजें",
      te: "విద్యార్థి లాగిన్ కోసం ఈ క్రెడెన్షియల్స్‌ను సేవ్ చేయండి",
      pa: "ਕਿਰਪਾ ਕਰਕੇ ਵਿਦਿਆਰਥੀ ਦੇ ਲਾਗਇਨ ਲਈ ਇਹ ਪ੍ਰਮਾਣ ਪੱਤਰ ਸੁਰੱਖਿਅਤ ਕਰੋ",
    },
    username: {
      en: "Username",
      hi: "यूज़रनेम",
      te: "వినియోగదారు పేరు",
      pa: "ਯੂਜ਼ਰਨਾਮ",
    },
    password: {
      en: "Password",
      hi: "पासवर्ड",
      te: "పాస్వర్డ్",
      pa: "ਪਾਸਵਰਡ",
    },
    copy: {
      en: "Copy",
      hi: "कॉपी",
      te: "కాపీ",
      pa: "ਕਾਪੀ",
    },
    copied: {
      en: "Copied!",
      hi: "कॉपी किया गया!",
      te: "కాపీ చేయబడింది!",
      pa: "ਕਾਪੀ ਕੀਤਾ ਗਿਆ!",
    },
    close: {
      en: "Close",
      hi: "बंद करें",
      te: "మూసివేయండి",
      pa: "ਬੰਦ ਕਰੋ",
    },
    instructions: {
      en: "Instructions",
      hi: "निर्देश",
      te: "సూచనలు",
      pa: "ਹਦਾਇਤਾਂ",
    },
    instructionsText: {
      en: "The student can use these credentials to login to the student portal. They will need to enter both the username and password.",
      hi: "छात्र छात्र पोर्टल में लॉगिन करने के लिए इन क्रेडेंशियल्स का उपयोग कर सकता है। उन्हें उपयोगकर्ता नाम और पासवर्ड दोनों दर्ज करने होंगे।",
      te: "విద్యార్థి పోర్టల్‌లో లాగిన్ చేయడానికి విద్యార్థి ఈ క్రెడెన్షియల్స్‌ను ఉపయోగించవచ్చు. వారు వినియోగదారు పేరు మరియు పాస్‌వర్డ్ రెండింటినీ నమోదు చేయాలి.",
      pa: "ਵਿਦਿਆਰਥੀ ਪੋਰਟਲ ਵਿੱਚ ਲਾਗਇਨ ਕਰਨ ਲਈ ਵਿਦਿਆਰਥੀ ਇਹਨਾਂ ਪ੍ਰਮਾਣ ਪੱਤਰਾਂ ਦੀ ਵਰਤੋਂ ਕਰ ਸਕਦਾ ਹੈ। ਉਹਨਾਂ ਨੂੰ ਯੂਜ਼ਰਨਾਮ ਅਤੇ ਪਾਸਵਰਡ ਦੋਵੇਂ ਦਰਜ ਕਰਨ ਦੀ ਲੋੜ ਹੋਵੇਗੀ।",
    },
  }
  
  const copyToClipboard = (text: string, type: "username" | "password") => {
    navigator.clipboard.writeText(text)
    if (type === "username") {
      setUsernameCopied(true)
      setTimeout(() => setUsernameCopied(false), 2000)
    } else {
      setPasswordCopied(true)
      setTimeout(() => setPasswordCopied(false), 2000)
    }
  }
  
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="w-full max-w-md"
      >
        <Card className="border border-border dark:border-border shadow-lg">
          <CardHeader className="pb-3 relative">
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-2"
              onClick={onClose}
            >
              <X size={18} />
            </Button>
            <CardTitle>{translations.title[language]}</CardTitle>
            <p className="text-sm text-muted-foreground">{translations.subtitle[language]}</p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="p-4 bg-primary/10 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <User size={18} className="text-primary" />
                <span className="font-medium">{student.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <School size={18} className="text-primary" />
                <span>{student.class}</span>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="flex items-center gap-2">
                  <User size={16} className="text-secondary" />
                  {translations.username[language]}
                </Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="username"
                    value={student.username}
                    readOnly
                    className="font-mono bg-muted"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => copyToClipboard(student.username, "username")}
                  >
                    {usernameCopied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="flex items-center gap-2">
                  <Key size={16} className="text-secondary" />
                  {translations.password[language]}
                </Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="password"
                    value={student.password}
                    readOnly
                    className="font-mono bg-muted"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => copyToClipboard(student.password || "", "password")}
                  >
                    {passwordCopied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-start gap-2">
                <Info size={18} className="text-muted-foreground mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium mb-1">{translations.instructions[language]}</h4>
                  <p className="text-sm text-muted-foreground">
                    {translations.instructionsText[language]}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
          
          <CardFooter className="flex justify-end">
            <Button onClick={onClose}>{translations.close[language]}</Button>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  )
}
