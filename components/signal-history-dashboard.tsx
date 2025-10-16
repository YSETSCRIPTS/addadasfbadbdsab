"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  TrendingDown,
  Target,
  Award,
  AlertCircle,
  Trash2,
  Check,
  X,
  Filter,
  BarChart3,
  ArrowLeft,
} from "lucide-react"
import {
  getSignalHistory,
  calculatePerformanceStats,
  updateSignalOutcome,
  deleteSignal,
  type StoredSignal,
  type PerformanceStats,
} from "@/lib/signal-storage"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface SignalHistoryDashboardProps {
  onBack: () => void
}

export default function SignalHistoryDashboard({ onBack }: SignalHistoryDashboardProps) {
  const [signals, setSignals] = useState<StoredSignal[]>([])
  const [stats, setStats] = useState<PerformanceStats | null>(null)
  const [filterOutcome, setFilterOutcome] = useState<"all" | "win" | "loss" | "pending">("all")
  const [filterPair, setFilterPair] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [editingSignal, setEditingSignal] = useState<string | null>(null)
  const [profitLossInput, setProfitLossInput] = useState("")

  useEffect(() => {
    loadData()
  }, [filterOutcome, filterPair, searchTerm])

  const loadData = () => {
    let allSignals = getSignalHistory()

    // Apply filters
    if (filterOutcome !== "all") {
      allSignals = allSignals.filter((s) => s.outcome === filterOutcome)
    }

    if (filterPair !== "all") {
      allSignals = allSignals.filter((s) => s.pair === filterPair)
    }

    if (searchTerm) {
      allSignals = allSignals.filter(
        (s) =>
          s.pair.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.primaryStrategy.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    setSignals(allSignals)
    setStats(calculatePerformanceStats())
  }

  const handleMarkOutcome = (signalId: string, outcome: "win" | "loss") => {
    const profitLoss = Number.parseFloat(profitLossInput) || 0
    updateSignalOutcome(signalId, outcome, profitLoss)
    setEditingSignal(null)
    setProfitLossInput("")
    loadData()
  }

  const handleDeleteSignal = (signalId: string) => {
    if (confirm("Are you sure you want to delete this signal?")) {
      deleteSignal(signalId)
      loadData()
    }
  }

  const uniquePairs = Array.from(new Set(getSignalHistory().map((s) => s.pair)))

  return (
    <div className="min-h-screen bg-[#131722] text-[#d1d4dc] p-6">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center justify-between mb-6"
      >
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={onBack} className="text-[#d1d4dc] hover:bg-[#2a2e39]">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-white">Signal History</h1>
            <p className="text-sm text-[#787b86]">Track your trading performance</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <BarChart3 className="h-6 w-6 text-[#2962ff]" />
        </div>
      </motion.div>

      {/* Performance Stats */}
      {stats && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
        >
          <Card className="bg-[#1e222d] border-[#2a2e39] p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#787b86]">Total Trades</p>
                <p className="text-2xl font-bold text-white">{stats.totalTrades}</p>
                <p className="text-xs text-[#787b86] mt-1">
                  {stats.wins}W / {stats.losses}L / {stats.pending}P
                </p>
              </div>
              <Target className="h-8 w-8 text-[#2962ff]" />
            </div>
          </Card>

          <Card className="bg-[#1e222d] border-[#2a2e39] p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#787b86]">Win Rate</p>
                <p className="text-2xl font-bold text-white">{stats.winRate.toFixed(1)}%</p>
                <p className="text-xs text-[#787b86] mt-1">
                  {stats.wins + stats.losses > 0 ? `${stats.wins + stats.losses} completed` : "No trades yet"}
                </p>
              </div>
              <Award className={`h-8 w-8 ${stats.winRate >= 60 ? "text-[#26a69a]" : "text-[#787b86]"}`} />
            </div>
          </Card>

          <Card className="bg-[#1e222d] border-[#2a2e39] p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#787b86]">Total P/L</p>
                <p className={`text-2xl font-bold ${stats.totalProfitLoss >= 0 ? "text-[#26a69a]" : "text-[#ef5350]"}`}>
                  {stats.totalProfitLoss >= 0 ? "+" : ""}
                  {stats.totalProfitLoss.toFixed(2)}
                </p>
                <p className="text-xs text-[#787b86] mt-1">Avg: {stats.averageProfitLoss.toFixed(2)}</p>
              </div>
              {stats.totalProfitLoss >= 0 ? (
                <TrendingUp className="h-8 w-8 text-[#26a69a]" />
              ) : (
                <TrendingDown className="h-8 w-8 text-[#ef5350]" />
              )}
            </div>
          </Card>

          <Card className="bg-[#1e222d] border-[#2a2e39] p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#787b86]">Current Streak</p>
                <p
                  className={`text-2xl font-bold ${stats.currentStreak > 0 ? "text-[#26a69a]" : stats.currentStreak < 0 ? "text-[#ef5350]" : "text-white"}`}
                >
                  {stats.currentStreak > 0 ? "+" : ""}
                  {stats.currentStreak}
                </p>
                <p className="text-xs text-[#787b86] mt-1">Best: {stats.longestWinStreak}W</p>
              </div>
              <AlertCircle className="h-8 w-8 text-[#f7931a]" />
            </div>
          </Card>
        </motion.div>
      )}

      {/* Filters */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-[#1e222d] border border-[#2a2e39] rounded p-4 mb-6"
      >
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-[#787b86]" />
            <span className="text-sm text-[#787b86]">Filters:</span>
          </div>

          <Select value={filterOutcome} onValueChange={(value: any) => setFilterOutcome(value)}>
            <SelectTrigger className="w-32 bg-[#131722] border-[#2a2e39]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="win">Wins</SelectItem>
              <SelectItem value="loss">Losses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterPair} onValueChange={setFilterPair}>
            <SelectTrigger className="w-40 bg-[#131722] border-[#2a2e39]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Pairs</SelectItem>
              {uniquePairs.map((pair) => (
                <SelectItem key={pair} value={pair}>
                  {pair}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Input
            placeholder="Search signals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-64 bg-[#131722] border-[#2a2e39]"
          />
        </div>
      </motion.div>

      {/* Signals List */}
      <div className="space-y-3">
        <AnimatePresence>
          {signals.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 bg-[#1e222d] border border-[#2a2e39] rounded"
            >
              <BarChart3 className="h-12 w-12 text-[#787b86] mx-auto mb-3" />
              <p className="text-[#787b86]">No signals found</p>
              <p className="text-sm text-[#787b86] mt-1">Start trading to see your signal history</p>
            </motion.div>
          ) : (
            signals.map((signal, index) => (
              <motion.div
                key={signal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="bg-[#1e222d] border-[#2a2e39] p-4 hover:border-[#2962ff] transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge
                          className={`${
                            signal.direction === "UP"
                              ? "bg-[#4ade80]/20 text-[#4ade80]"
                              : "bg-[#ef5350]/20 text-[#ef5350]"
                          }`}
                        >
                          {signal.direction === "UP" ? (
                            <TrendingUp className="h-3 w-3 mr-1" />
                          ) : (
                            <TrendingDown className="h-3 w-3 mr-1" />
                          )}
                          {signal.direction}
                        </Badge>
                        <span className="font-semibold text-white">{signal.pair}</span>
                        <span className="text-sm text-[#787b86]">{signal.timeframe}</span>
                        <Badge variant="outline" className="border-[#2a2e39] text-[#787b86]">
                          {signal.confidence}%
                        </Badge>
                        {signal.outcome && (
                          <Badge
                            className={`${
                              signal.outcome === "win"
                                ? "bg-[#26a69a]/20 text-[#26a69a]"
                                : signal.outcome === "loss"
                                  ? "bg-[#ef5350]/20 text-[#ef5350]"
                                  : "bg-[#787b86]/20 text-[#787b86]"
                            }`}
                          >
                            {signal.outcome === "win" ? "WIN" : signal.outcome === "loss" ? "LOSS" : "PENDING"}
                          </Badge>
                        )}
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                        <div>
                          <p className="text-[#787b86]">Entry Time</p>
                          <p className="text-white font-mono">{signal.entryTime}</p>
                        </div>
                        <div>
                          <p className="text-[#787b86]">Strategy</p>
                          <p className="text-white">{signal.primaryStrategy}</p>
                        </div>
                        <div>
                          <p className="text-[#787b86]">Strength</p>
                          <p className="text-white">{signal.strength}</p>
                        </div>
                        <div>
                          <p className="text-[#787b86]">Date</p>
                          <p className="text-white">{new Date(signal.timestamp).toLocaleDateString()}</p>
                        </div>
                      </div>

                      {signal.profitLoss !== 0 && (
                        <div className="mt-2">
                          <span
                            className={`text-sm font-semibold ${signal.profitLoss! > 0 ? "text-[#26a69a]" : "text-[#ef5350]"}`}
                          >
                            P/L: {signal.profitLoss! > 0 ? "+" : ""}
                            {signal.profitLoss?.toFixed(2)}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {signal.outcome === "pending" && (
                        <>
                          {editingSignal === signal.id ? (
                            <div className="flex items-center gap-2">
                              <Input
                                type="number"
                                placeholder="P/L"
                                value={profitLossInput}
                                onChange={(e) => setProfitLossInput(e.target.value)}
                                className="w-24 h-8 bg-[#131722] border-[#2a2e39]"
                              />
                              <Button
                                size="sm"
                                onClick={() => handleMarkOutcome(signal.id, "win")}
                                className="bg-[#26a69a] hover:bg-[#26a69a]/80 h-8"
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => handleMarkOutcome(signal.id, "loss")}
                                className="bg-[#ef5350] hover:bg-[#ef5350]/80 h-8"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost" onClick={() => setEditingSignal(null)} className="h-8">
                                Cancel
                              </Button>
                            </div>
                          ) : (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setEditingSignal(signal.id)}
                              className="border-[#2a2e39] hover:bg-[#2a2e39]"
                            >
                              Mark Result
                            </Button>
                          )}
                        </>
                      )}
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDeleteSignal(signal.id)}
                        className="text-[#ef5350] hover:bg-[#ef5350]/20"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
