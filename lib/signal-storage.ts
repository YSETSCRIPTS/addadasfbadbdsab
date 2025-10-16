export interface StoredSignal {
  id: string
  timestamp: number
  pair: string
  timeframe: string
  minute: number
  direction: "UP" | "DOWN"
  confidence: number
  entryTime: string
  expiryTime: string
  primaryStrategy: string
  confluences: string[]
  strength: "WEAK" | "MODERATE" | "STRONG" | "VERY_STRONG" | "ELITE"
  riskReward: number
  recommendedTimeframe: string
  timeframeReason: string
  strategies: any
  // Performance tracking
  outcome?: "win" | "loss" | "pending"
  profitLoss?: number
  notes?: string
}

export interface PerformanceStats {
  totalTrades: number
  wins: number
  losses: number
  pending: number
  winRate: number
  totalProfitLoss: number
  averageProfitLoss: number
  bestTrade: number
  worstTrade: number
  currentStreak: number
  longestWinStreak: number
  longestLossStreak: number
}

const STORAGE_KEY = "tradiesnap_signal_history"
const MAX_SIGNALS = 500 // Keep last 500 signals

export function saveSignal(signal: any, pair: string, timeframe: string): StoredSignal {
  const storedSignal: StoredSignal = {
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: Date.now(),
    pair,
    timeframe,
    ...signal,
    outcome: "pending",
    profitLoss: 0,
  }

  const history = getSignalHistory()
  history.unshift(storedSignal) // Add to beginning

  // Keep only last MAX_SIGNALS
  if (history.length > MAX_SIGNALS) {
    history.splice(MAX_SIGNALS)
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  return storedSignal
}

export function getSignalHistory(): StoredSignal[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error("Error loading signal history:", error)
    return []
  }
}

export function updateSignalOutcome(
  signalId: string,
  outcome: "win" | "loss",
  profitLoss: number,
  notes?: string,
): void {
  const history = getSignalHistory()
  const signal = history.find((s) => s.id === signalId)

  if (signal) {
    signal.outcome = outcome
    signal.profitLoss = profitLoss
    if (notes) signal.notes = notes

    localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  }
}

export function deleteSignal(signalId: string): void {
  const history = getSignalHistory()
  const filtered = history.filter((s) => s.id !== signalId)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
}

export function clearSignalHistory(): void {
  localStorage.removeItem(STORAGE_KEY)
}

export function calculatePerformanceStats(): PerformanceStats {
  const history = getSignalHistory()
  const completedTrades = history.filter((s) => s.outcome !== "pending")

  const wins = completedTrades.filter((s) => s.outcome === "win").length
  const losses = completedTrades.filter((s) => s.outcome === "loss").length
  const pending = history.filter((s) => s.outcome === "pending").length

  const totalProfitLoss = completedTrades.reduce((sum, s) => sum + (s.profitLoss || 0), 0)
  const averageProfitLoss = completedTrades.length > 0 ? totalProfitLoss / completedTrades.length : 0

  const profitLosses = completedTrades.map((s) => s.profitLoss || 0)
  const bestTrade = profitLosses.length > 0 ? Math.max(...profitLosses) : 0
  const worstTrade = profitLosses.length > 0 ? Math.min(...profitLosses) : 0

  // Calculate streaks
  let currentStreak = 0
  let longestWinStreak = 0
  let longestLossStreak = 0
  let tempWinStreak = 0
  let tempLossStreak = 0

  for (let i = 0; i < completedTrades.length; i++) {
    const trade = completedTrades[i]

    if (i === 0) {
      currentStreak = trade.outcome === "win" ? 1 : -1
    } else {
      const prevTrade = completedTrades[i - 1]
      if (trade.outcome === prevTrade.outcome) {
        currentStreak = trade.outcome === "win" ? currentStreak + 1 : currentStreak - 1
      } else {
        currentStreak = trade.outcome === "win" ? 1 : -1
      }
    }

    if (trade.outcome === "win") {
      tempWinStreak++
      tempLossStreak = 0
      longestWinStreak = Math.max(longestWinStreak, tempWinStreak)
    } else {
      tempLossStreak++
      tempWinStreak = 0
      longestLossStreak = Math.max(longestLossStreak, tempLossStreak)
    }
  }

  return {
    totalTrades: history.length,
    wins,
    losses,
    pending,
    winRate: completedTrades.length > 0 ? (wins / completedTrades.length) * 100 : 0,
    totalProfitLoss,
    averageProfitLoss,
    bestTrade,
    worstTrade,
    currentStreak,
    longestWinStreak,
    longestLossStreak,
  }
}

export function getSignalsByDateRange(startDate: Date, endDate: Date): StoredSignal[] {
  const history = getSignalHistory()
  return history.filter((s) => s.timestamp >= startDate.getTime() && s.timestamp <= endDate.getTime())
}

export function getSignalsByPair(pair: string): StoredSignal[] {
  const history = getSignalHistory()
  return history.filter((s) => s.pair === pair)
}

export function getSignalsByOutcome(outcome: "win" | "loss" | "pending"): StoredSignal[] {
  const history = getSignalHistory()
  return history.filter((s) => s.outcome === outcome)
}
