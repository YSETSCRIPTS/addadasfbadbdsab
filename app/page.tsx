"use client"

import { useState, useEffect } from "react"
import LoadingScreen from "@/components/loading-screen"
import LoginScreen from "@/components/login-screen"
import FounderChoiceScreen from "@/components/founder-choice-screen"
import ProTraderBot from "@/components/pro-trader-bot"
import FounderDashboard from "@/components/founder-dashboard"

export default function Home() {
  const [appState, setAppState] = useState<"loading" | "login" | "founderChoice" | "app" | "dashboard">("loading")
  const [userKey, setUserKey] = useState<string | null>(null)
  const [keyType, setKeyType] = useState<"free" | "pro" | "founder" | null>(null)

  useEffect(() => {
    // Check if user is already logged in
    const storedKey = localStorage.getItem("accessKey")
    const storedKeyType = localStorage.getItem("keyType") as "free" | "pro" | "founder" | null
    const loginTime = localStorage.getItem("loginTime")

    if (storedKey && storedKeyType && loginTime) {
      const now = Date.now()
      const elapsed = now - Number.parseInt(loginTime)

      // Check if free key has expired (24 hours)
      if (storedKeyType === "free" && elapsed > 24 * 60 * 60 * 1000) {
        // Key expired
        localStorage.removeItem("accessKey")
        localStorage.removeItem("keyType")
        localStorage.removeItem("loginTime")
        setAppState("login")
      } else {
        // Valid session
        setUserKey(storedKey)
        setKeyType(storedKeyType)
        if (storedKeyType === "founder") {
          setAppState("founderChoice")
        } else {
          setAppState("app")
        }
      }
    }
  }, [])

  const handleLoadingComplete = () => {
    setAppState("login")
  }

  const handleLogin = (key: string, type: "free" | "pro" | "founder") => {
    setUserKey(key)
    setKeyType(type)
    localStorage.setItem("accessKey", key)
    localStorage.setItem("keyType", type)
    localStorage.setItem("loginTime", Date.now().toString())

    if (type === "founder") {
      setAppState("founderChoice")
    } else {
      setAppState("app")
    }
  }

  const handleFounderChoice = (choice: "dashboard" | "trading") => {
    if (choice === "dashboard") {
      setAppState("dashboard")
    } else {
      setAppState("app")
    }
  }

  if (appState === "loading") {
    return <LoadingScreen onComplete={handleLoadingComplete} />
  }

  if (appState === "login") {
    return <LoginScreen onLogin={handleLogin} />
  }

  if (appState === "founderChoice") {
    return <FounderChoiceScreen onChoice={handleFounderChoice} />
  }

  if (appState === "dashboard") {
    return <FounderDashboard userKey={userKey} onBackToChoice={() => setAppState("founderChoice")} />
  }

  return <ProTraderBot userKey={userKey} keyType={keyType} />
}
