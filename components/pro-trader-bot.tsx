"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Clock,
  AlertTriangle,
  BarChart3,
  Settings,
  Bell,
  ChevronDown,
  LogOut,
  Calculator,
  BookOpen,
  GraduationCap,
} from "lucide-react"
import ProTraderChartAnalyzer from "@/components/pro-trader-chart-analyzer"
import ProTraderSignalDisplay from "@/components/pro-trader-signal-display"
import { Switch } from "@/components/ui/switch"
import AnalysisProgressModal from "@/components/analysis-progress-modal"
import SignalHistoryDashboard from "@/components/signal-history-dashboard"
import RiskManagementCalculator from "@/components/risk-management-calculator"
import PriceTicker from "@/components/price-ticker"
import PriceAlertsPanel from "@/components/price-alerts-panel"
import SettingsPanel from "@/components/settings-panel"
import TradingJournal from "@/components/trading-journal"
import EducationCenter from "@/components/education-center"
import { saveSignal } from "@/lib/signal-storage"
import { getActiveAlerts, checkAlerts } from "@/lib/price-alerts"
import { getUserSettings } from "@/lib/user-settings"
import { useToast } from "@/hooks/use-toast"

interface ProTraderBotProps {
  userKey: string | null
  keyType: "free" | "pro" | "founder" | null
}

export default function ProTraderBot({ userKey, keyType }: ProTraderBotProps) {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [analysisResult, setAnalysisResult] = useState<any | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [dailyStats, setDailyStats] = useState({
    tradesCount: 0,
    winRate: 0,
    dailyPnL: 0,
    maxRiskReached: false,
  })

  const [selectedTimeframe, setSelectedTimeframe] = useState("1M")
  const [selectedPair, setSelectedPair] = useState("USD/BRL-OTC")
  const [showPairDropdown, setShowPairDropdown] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [quickTradingMode, setQuickTradingMode] = useState(false)
  const [dailyNotification, setDailyNotification] = useState<string | null>(null)
  const [analysisSteps, setAnalysisSteps] = useState<string[]>([])
  const [showAnalysisModal, setShowAnalysisModal] = useState(false)
  const [currentView, setCurrentView] = useState<"trading" | "history" | "risk">("trading")
  const [showAlertsPanel, setShowAlertsPanel] = useState(false)
  const [showSettingsPanel, setShowSettingsPanel] = useState(false)
  const [showJournal, setShowJournal] = useState(false)
  const [showEducation, setShowEducation] = useState(false)
  const [activeAlertsCount, setActiveAlertsCount] = useState(0)
  const [userSettings, setUserSettings] = useState(getUserSettings())
  const { toast } = useToast()

  const otcPairs = [
    // OTC Forex Pairs
    "USD/BRL-OTC",
    "USD/INR-OTC",
    "USD/JPY-OTC",
    "USD/MXN-OTC",
    "USD/PHP-OTC",
    "EUR/USD-OTC",
    "GBP/USD-OTC",
    "AUD/USD-OTC",
    "USD/CAD-OTC",
    "USD/CHF-OTC",
    "NZD/USD-OTC",
    "AUD/JPY-OTC",
    "GBP/JPY-OTC",
    "EUR/JPY-OTC",
    "EUR/GBP-OTC",
    "AUD/CAD-OTC",
    "GBP/AUD-OTC",
    "EUR/AUD-OTC",

    // Cryptocurrency Pairs
    "BTC/USD",
    "ETH/USD",
    "BNB/USD",
    "XRP/USD",
    "ADA/USD",
    "SOL/USD",
    "DOGE/USD",
    "MATIC/USD",
    "DOT/USD",
    "LTC/USD",
    "AVAX/USD",
    "LINK/USD",
    "UNI/USD",
    "ATOM/USD",
    "XLM/USD",

    // OTC Stocks/Indices
    "AAPL-OTC",
    "GOOGL-OTC",
    "MSFT-OTC",
    "AMZN-OTC",
    "TSLA-OTC",
    "META-OTC",
    "NVDA-OTC",
    "NFLX-OTC",
    "AMD-OTC",
    "BABA-OTC",
    "SPX500-OTC",
    "US30-OTC",
    "NAS100-OTC",
    "UK100-OTC",
    "GER40-OTC",
    "JPN225-OTC",
  ]

  const timeframes = quickTradingMode ? ["5s", "10s"] : ["10s", "15s", "30s", "1M", "5M", "15M", "1H", "4H", "1D"]

  const motivationalMessages = [
    "Stay disciplined! Consistency is the key to trading success.",
    "Remember: Risk management is more important than winning trades.",
    "Great traders focus on the process, not just the profits.",
    "Every loss is a lesson. Keep learning and improving!",
    "Patience pays off. Wait for high-quality setups.",
    "Your mindset determines your success. Stay positive!",
    "Trust your analysis and stick to your trading plan.",
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const settings = getUserSettings()
    setUserSettings(settings)
    setSelectedTimeframe(settings.defaultTimeframe)
  }, [showSettingsPanel])

  useEffect(() => {
    const today = new Date().toDateString()
    const lastShown = localStorage.getItem("lastMotivationalDate")

    if (lastShown !== today) {
      const randomMessage = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)]
      setDailyNotification(randomMessage)
      localStorage.setItem("lastMotivationalDate", today)
    }
  }, [])

  useEffect(() => {
    const checkPriceAlerts = () => {
      const mockPrices: Record<string, number> = {}
      otcPairs.forEach((pair) => {
        mockPrices[pair] = 1.1 + Math.random() * 0.5
      })

      const triggered = checkAlerts(mockPrices)
      if (userSettings.enablePriceAlerts && userSettings.enableNotifications) {
        triggered.forEach((alert) => {
          toast({
            title: "Price Alert Triggered!",
            description: `${alert.pair} is now ${alert.condition} ${alert.targetPrice.toFixed(4)}`,
          })
        })
      }

      setActiveAlertsCount(getActiveAlerts().length)
    }

    checkPriceAlerts()
    const interval = setInterval(checkPriceAlerts, 5000)
    return () => clearInterval(interval)
  }, [otcPairs, toast, userSettings])

  const handlePairSelect = (pair: string) => {
    setSelectedPair(pair)
    setShowPairDropdown(false)
  }

  const handleTimeframeSelect = (timeframe: string) => {
    setSelectedTimeframe(timeframe)
  }

  const handleLogout = () => {
    localStorage.removeItem("accessKey")
    localStorage.removeItem("keyType")
    localStorage.removeItem("loginTime")
    window.location.reload()
  }

  const formatBDTime = (date: Date) => {
    return date.toLocaleString("en-US", {
      timeZone: "Asia/Dhaka",
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })
  }

  const handleAnalysisComplete = () => {
    setShowAnalysisModal(false)
    setIsAnalyzing(false)
    generateProTraderSignal()
  }

  const generateProTraderSignal = () => {
    const now = new Date()
    const entryMinute = now.getMinutes()

    const mockData = Array.from({ length: 100 }, (_, i) => ({
      time: i,
      open: 1.1 + Math.random() * 0.01,
      high: 1.1 + Math.random() * 0.015,
      low: 1.099 + Math.random() * 0.01,
      close: 1.1 + Math.random() * 0.01,
      volume: Math.random() * 1000,
    }))

    const strategies = applyAllProStrategies(mockData, entryMinute)

    const bullishSignals = Object.values(strategies).filter((s: any) => s.signal === "UP").length
    const bearishSignals = Object.values(strategies).filter((s: any) => s.signal === "DOWN").length
    const totalSignals = bullishSignals + bearishSignals

    const direction = bullishSignals > bearishSignals ? "UP" : "DOWN"
    const confidence = Math.round((Math.max(bullishSignals, bearishSignals) / totalSignals) * 100)

    const strongSignals = Object.values(strategies).filter((s: any) => s.strength > 70).length
    let strength: "WEAK" | "MODERATE" | "STRONG" | "VERY_STRONG" | "ELITE"
    if (strongSignals >= 5) strength = "ELITE"
    else if (strongSignals >= 4) strength = "VERY_STRONG"
    else if (strongSignals >= 3) strength = "STRONG"
    else if (strongSignals >= 2) strength = "MODERATE"
    else strength = "WEAK"

    const sortedStrategies = Object.entries(strategies).sort((a: any, b: any) => b[1].strength - a[1].strength)
    const primaryStrategy = sortedStrategies[0][0]

    const confluences = sortedStrategies
      .slice(1, 4)
      .filter((s: any) => s[1].signal === direction)
      .map((s: any) => `${s[0]} (${s[1].strength}%)`)

    const { timeframe, reason } = calculateOptimalTimeframe(confidence, strongSignals, strategies)

    const entryTime = now.toLocaleTimeString("en-US", { hour12: false })
    const expiryDate = new Date(now.getTime() + getTimeframeMilliseconds(timeframe))
    const expiryTime = expiryDate.toLocaleTimeString("en-US", { hour12: false })

    const signal = {
      minute: entryMinute,
      direction,
      confidence,
      entryTime,
      expiryTime,
      primaryStrategy,
      confluences,
      strength,
      riskReward: confidence > 75 ? 2.5 : confidence > 65 ? 2.0 : 1.5,
      recommendedTimeframe: timeframe,
      timeframeReason: reason,
      strategies,
    }

    saveSignal(signal, selectedPair, selectedTimeframe)

    setAnalysisResult({ signals: [signal], sessionAnalysis: {}, tradingRecommendations: {} })
  }

  const applyAllProStrategies = (data: any[], minute: number) => {
    const latest = data[data.length - 1]
    const prev = data[data.length - 2]

    return {
      "EMA Crossover": {
        signal: latest.close > latest.open ? "UP" : "DOWN",
        strength: 65 + Math.random() * 20,
      },
      "RSI Divergence": {
        signal: Math.random() > 0.5 ? "UP" : "DOWN",
        strength: 60 + Math.random() * 25,
      },
      "MACD Signal": {
        signal: latest.close > prev.close ? "UP" : "DOWN",
        strength: 70 + Math.random() * 15,
      },
      "Volume Confirmation": {
        signal: latest.volume > 500 ? "UP" : "DOWN",
        strength: 55 + Math.random() * 30,
      },
      "Trendline Break": {
        signal: latest.high > prev.high ? "UP" : "DOWN",
        strength: 65 + Math.random() * 20,
      },
      "Order Block": {
        signal: Math.random() > 0.4 ? "UP" : "DOWN",
        strength: 75 + Math.random() * 15,
      },
      "Smart Money Concepts": {
        signal: latest.close > latest.open ? "UP" : "DOWN",
        strength: 70 + Math.random() * 20,
      },
      "2-Candle Rejection": {
        signal: Math.random() > 0.5 ? "UP" : "DOWN",
        strength: 60 + Math.random() * 25,
      },
      "Pattern Recognition": {
        signal: minute % 2 === 0 ? "UP" : "DOWN",
        strength: 65 + Math.random() * 20,
      },
    }
  }

  const calculateOptimalTimeframe = (confidence: number, strongSignals: number, strategies: any) => {
    if (quickTradingMode) {
      if (confidence > 75 && strongSignals >= 4) {
        return {
          timeframe: "5s" as const,
          reason: "Very high confidence with multiple strong signals - perfect for 5s quick trade",
        }
      }
      return { timeframe: "10s" as const, reason: "Good setup for 10s quick trade with solid confirmation" }
    }

    if (confidence > 80 && strongSignals >= 5) {
      return {
        timeframe: "10s" as const,
        reason: "Exceptional confidence with 5+ strong signals - ideal for 10s entry",
      }
    }

    if (confidence > 72 && strongSignals >= 3) {
      return {
        timeframe: "15s" as const,
        reason: "High confidence with strong momentum - 15s provides good risk/reward",
      }
    }

    if (confidence > 65 && strongSignals >= 2) {
      return { timeframe: "30s" as const, reason: "Solid setup with good confluences - 30s allows pattern to develop" }
    }

    return { timeframe: "1M" as const, reason: "Moderate confidence - 1M timeframe recommended for safer entry" }
  }

  const getTimeframeMilliseconds = (timeframe: string) => {
    const map: Record<string, number> = {
      "5s": 5000,
      "10s": 10000,
      "15s": 15000,
      "30s": 30000,
      "1M": 60000,
      "5M": 300000,
      "15M": 900000,
      "1H": 3600000,
      "4H": 14400000,
      "1D": 86400000,
    }
    return map[timeframe] || 60000
  }

  const handleQuickTradingToggle = (enabled: boolean) => {
    setQuickTradingMode(enabled)
    // Automatically switch to appropriate timeframe
    if (enabled) {
      setSelectedTimeframe("5s")
    } else {
      setSelectedTimeframe("1M")
    }
  }

  if (currentView === "history") {
    return <SignalHistoryDashboard onBack={() => setCurrentView("trading")} />
  }

  if (currentView === "risk") {
    return (
      <div className="min-h-screen bg-[#131722] text-[#d1d4dc]">
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-[#1e222d] border-b border-[#2a2e39] sticky top-0 z-50"
        >
          <div className="flex items-center justify-between px-4 h-12">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-6"
            >
              <div className="flex items-center gap-2">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded flex items-center justify-center cursor-pointer"
                  onClick={() => setCurrentView("trading")}
                >
                  <BarChart3 className="h-5 w-5 text-white" />
                </motion.div>
                <span className="text-white font-semibold text-lg">TradieSnap</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-3"
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentView("trading")}
                className="text-[#d1d4dc] hover:bg-[#2a2e39]"
              >
                Back to Trading
              </Button>
            </motion.div>
          </div>
        </motion.header>

        <div className="p-6 max-w-4xl mx-auto">
          <RiskManagementCalculator />
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#131722] text-[#d1d4dc]"
    >
      <AnalysisProgressModal
        isOpen={showAnalysisModal}
        analysisSteps={analysisSteps}
        isAnalyzing={isAnalyzing}
        onComplete={handleAnalysisComplete}
      />

      <AnimatePresence>
        {showAlertsPanel && <PriceAlertsPanel pairs={otcPairs} onClose={() => setShowAlertsPanel(false)} />}
        {showSettingsPanel && <SettingsPanel onClose={() => setShowSettingsPanel(false)} availablePairs={otcPairs} />}
        {showJournal && <TradingJournal onClose={() => setShowJournal(false)} />}
        {showEducation && <EducationCenter onClose={() => setShowEducation(false)} />}
      </AnimatePresence>

      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-[#1e222d] border-b border-[#2a2e39] sticky top-0 z-50"
      >
        <div className="flex items-center justify-between px-4 h-12">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-6"
          >
            <div className="flex items-center gap-2">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded flex items-center justify-center cursor-pointer"
              >
                <BarChart3 className="h-5 w-5 text-white" />
              </motion.div>
              <span className="text-white font-semibold text-lg">TradieSnap</span>
              {keyType && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    keyType === "founder"
                      ? "bg-[#f7931a]/20 text-[#f7931a]"
                      : keyType === "pro"
                        ? "bg-[#2962ff]/20 text-[#2962ff]"
                        : "bg-[#787b86]/20 text-[#787b86]"
                  }`}
                >
                  {keyType.toUpperCase()}
                </motion.span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentView("history")}
                  className="text-[#d1d4dc] hover:bg-[#2a2e39] flex items-center gap-2"
                >
                  <Clock className="h-4 w-4" />
                  <span className="hidden md:inline">History</span>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCurrentView("risk")}
                  className="text-[#d1d4dc] hover:bg-[#2a2e39] flex items-center gap-2"
                >
                  <Calculator className="h-4 w-4" />
                  <span className="hidden md:inline">Risk Calc</span>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAlertsPanel(true)}
                  className="text-[#d1d4dc] hover:bg-[#2a2e39] flex items-center gap-2 relative"
                >
                  <Bell className="h-4 w-4" />
                  {activeAlertsCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-[#2962ff] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                      {activeAlertsCount}
                    </span>
                  )}
                  <span className="hidden md:inline">Alerts</span>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowJournal(true)}
                  className="text-[#d1d4dc] hover:bg-[#2a2e39] flex items-center gap-2"
                >
                  <BookOpen className="h-4 w-4" />
                  <span className="hidden md:inline">Journal</span>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowEducation(true)}
                  className="text-[#d1d4dc] hover:bg-[#2a2e39] flex items-center gap-2"
                >
                  <GraduationCap className="h-4 w-4" />
                  <span className="hidden md:inline">Learn</span>
                </Button>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-3"
          >
            <div className="hidden md:flex items-center gap-2 bg-[#131722] px-3 py-1.5 rounded">
              <Clock className="h-4 w-4 text-[#787b86]" />
              <span className="text-sm font-mono text-[#d1d4dc]">{formatBDTime(currentTime)}</span>
            </div>

            <div className="relative">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="text-[#d1d4dc] hover:bg-[#2a2e39] relative"
                >
                  <Bell className="h-4 w-4" />
                  {dailyNotification && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-1 right-1 w-2 h-2 bg-[#2962ff] rounded-full"
                    />
                  )}
                </Button>
              </motion.div>
              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-80 bg-[#1e222d] border border-[#2a2e39] rounded shadow-lg z-50"
                  >
                    <div className="p-3 border-b border-[#2a2e39]">
                      <h3 className="text-sm font-semibold text-white">Notifications</h3>
                    </div>
                    <div className="p-3 max-h-96 overflow-y-auto">
                      {dailyNotification ? (
                        <motion.div
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          className="bg-[#131722] p-3 rounded border border-[#2a2e39]"
                        >
                          <div className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-[#2962ff] rounded-full mt-1.5 flex-shrink-0" />
                            <div>
                              <p className="text-sm text-[#d1d4dc] leading-relaxed">{dailyNotification}</p>
                              <p className="text-xs text-[#787b86] mt-2">Daily Motivation</p>
                            </div>
                          </div>
                        </motion.div>
                      ) : (
                        <div className="text-center py-8">
                          <Bell className="h-8 w-8 text-[#787b86] mx-auto mb-2" />
                          <p className="text-sm text-[#787b86]">No new notifications</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSettings(!showSettings)}
                  className="text-[#d1d4dc] hover:bg-[#2a2e39]"
                >
                  <Settings className="h-4 w-4" />
                </Button>
              </motion.div>
              <AnimatePresence>
                {showSettings && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-48 bg-[#1e222d] border border-[#2a2e39] rounded shadow-lg p-3 z-50"
                  >
                    <div className="space-y-2">
                      <motion.button
                        whileHover={{ x: 5, backgroundColor: "rgba(42, 46, 57, 0.5)" }}
                        onClick={() => {
                          setShowSettings(false)
                          setShowSettingsPanel(true)
                        }}
                        className="w-full text-left text-sm text-[#d1d4dc] hover:text-white p-2 rounded"
                      >
                        Preferences
                      </motion.button>
                      <motion.button
                        whileHover={{ x: 5, backgroundColor: "rgba(42, 46, 57, 0.5)" }}
                        className="w-full text-left text-sm text-[#d1d4dc] hover:text-white p-2 rounded"
                      >
                        Account
                      </motion.button>
                      <motion.button
                        whileHover={{ x: 5, backgroundColor: "rgba(42, 46, 57, 0.5)" }}
                        onClick={handleLogout}
                        className="w-full text-left text-sm text-red-400 hover:text-red-300 p-2 rounded flex items-center gap-2"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {userSettings.showPriceTicker && <PriceTicker pairs={otcPairs} />}
      </motion.header>

      <div className={`flex ${userSettings.showPriceTicker ? "h-[calc(100vh-6rem)]" : "h-[calc(100vh-3rem)]"}`}>
        <main className="flex-1 overflow-auto">
          <div className="p-4 space-y-4">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center justify-between bg-[#1e222d] p-3 rounded"
            >
              <div className="flex items-center gap-4">
                <div className="relative">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      variant="ghost"
                      onClick={() => setShowPairDropdown(!showPairDropdown)}
                      className="text-white font-semibold hover:bg-[#2a2e39]"
                    >
                      {selectedPair}
                      <motion.div animate={{ rotate: showPairDropdown ? 180 : 0 }} transition={{ duration: 0.2 }}>
                        <ChevronDown className="h-4 w-4 ml-2" />
                      </motion.div>
                    </Button>
                  </motion.div>
                  <AnimatePresence>
                    {showPairDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-48 bg-[#1e222d] border border-[#2a2e39] rounded shadow-lg max-h-64 overflow-y-auto z-10"
                      >
                        {otcPairs.map((pair, index) => (
                          <motion.button
                            key={pair}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.03 }}
                            whileHover={{ x: 5, backgroundColor: "rgba(42, 46, 57, 0.5)" }}
                            onClick={() => handlePairSelect(pair)}
                            className={`w-full text-left px-4 py-2 text-sm ${
                              selectedPair === pair ? "bg-[#2a2e39] text-[#2962ff]" : "text-[#d1d4dc]"
                            }`}
                          >
                            {pair}
                          </motion.button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex items-center gap-2">
                  {timeframes.map((timeframe, index) => (
                    <motion.div
                      key={timeframe}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleTimeframeSelect(timeframe)}
                        className={`${
                          selectedTimeframe === timeframe
                            ? "bg-[#2962ff] text-white hover:bg-[#1e53e5]"
                            : "text-[#787b86] hover:bg-[#2a2e39] hover:text-white"
                        } transition-all duration-200`}
                      >
                        {timeframe}
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-3"
              >
                <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-2 px-3 py-2">
                  <span className="text-sm text-[#d1d4dc] font-sans">Quick Trading</span>
                  <Switch checked={quickTradingMode} onCheckedChange={handleQuickTradingToggle} />
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
              <Alert className="border-[#2a2e39] bg-[#1e222d]">
                <AlertTriangle className="h-4 w-4 text-[#f7931a]" />
                <AlertDescription className="text-[#d1d4dc] text-sm">
                  <strong className="text-white">Risk Warning:</strong> Trading involves substantial risk. This system
                  uses 17+ professional strategies but cannot guarantee profits. Always use proper risk management.
                </AlertDescription>
              </Alert>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-4"
            >
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="lg:col-span-2 space-y-4"
              >
                <ProTraderChartAnalyzer
                  onAnalysis={() => {
                    setShowAnalysisModal(true)
                    setIsAnalyzing(true)
                  }}
                  isAnalyzing={isAnalyzing}
                  analysisResult={analysisResult}
                  onAnalysisStepsUpdate={(steps) => {
                    setAnalysisSteps(steps)
                    if (steps[steps.length - 1]?.includes("COMPLETE")) {
                      setIsAnalyzing(false)
                    }
                  }}
                />
              </motion.div>

              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="space-y-4"
              >
                <ProTraderSignalDisplay analysisResult={analysisResult} isAnalyzing={isAnalyzing} />
              </motion.div>
            </motion.div>
          </div>
        </main>
      </div>
    </motion.div>
  )
}
