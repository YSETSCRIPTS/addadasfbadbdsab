"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Plus, Trash2, Edit, TrendingUp, TrendingDown, X, Save } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  saveJournalEntry,
  getJournalEntries,
  updateJournalEntry,
  deleteJournalEntry,
  type JournalEntry,
} from "@/lib/trading-journal"

interface TradingJournalProps {
  onClose: () => void
}

export default function TradingJournal({ onClose }: TradingJournalProps) {
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    pair: "",
    direction: "UP" as "UP" | "DOWN",
    entryPrice: "",
    exitPrice: "",
    outcome: "win" as "win" | "loss" | "breakeven",
    profitLoss: "",
    notes: "",
    lessonsLearned: "",
  })

  useEffect(() => {
    loadEntries()
  }, [])

  const loadEntries = () => {
    setEntries(getJournalEntries())
  }

  const handleSubmit = () => {
    if (!formData.pair || !formData.notes) {
      alert("Please fill in pair and notes")
      return
    }

    if (editingId) {
      updateJournalEntry(editingId, {
        ...formData,
        entryPrice: formData.entryPrice ? Number.parseFloat(formData.entryPrice) : undefined,
        exitPrice: formData.exitPrice ? Number.parseFloat(formData.exitPrice) : undefined,
        profitLoss: formData.profitLoss ? Number.parseFloat(formData.profitLoss) : undefined,
      })
      setEditingId(null)
    } else {
      saveJournalEntry({
        ...formData,
        entryPrice: formData.entryPrice ? Number.parseFloat(formData.entryPrice) : undefined,
        exitPrice: formData.exitPrice ? Number.parseFloat(formData.exitPrice) : undefined,
        profitLoss: formData.profitLoss ? Number.parseFloat(formData.profitLoss) : undefined,
      })
    }

    setFormData({
      pair: "",
      direction: "UP",
      entryPrice: "",
      exitPrice: "",
      outcome: "win",
      profitLoss: "",
      notes: "",
      lessonsLearned: "",
    })
    setShowAddForm(false)
    loadEntries()
  }

  const handleEdit = (entry: JournalEntry) => {
    setFormData({
      pair: entry.pair,
      direction: entry.direction,
      entryPrice: entry.entryPrice?.toString() || "",
      exitPrice: entry.exitPrice?.toString() || "",
      outcome: entry.outcome || "win",
      profitLoss: entry.profitLoss?.toString() || "",
      notes: entry.notes,
      lessonsLearned: entry.lessonsLearned || "",
    })
    setEditingId(entry.id)
    setShowAddForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this journal entry?")) {
      deleteJournalEntry(id)
      loadEntries()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#1e222d] border border-[#2a2e39] rounded-lg max-w-4xl w-full max-h-[85vh] overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between p-4 border-b border-[#2a2e39]">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#2962ff]" />
            <h2 className="text-lg font-semibold text-white">Trading Journal</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="text-[#787b86] hover:text-white">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {!showAddForm && (
            <Button onClick={() => setShowAddForm(true)} className="w-full bg-[#2962ff] hover:bg-[#1e53e5]">
              <Plus className="h-4 w-4 mr-2" />
              New Journal Entry
            </Button>
          )}

          <AnimatePresence>
            {showAddForm && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
              >
                <Card className="bg-[#131722] border-[#2a2e39] p-4">
                  <h3 className="font-semibold text-white mb-4">{editingId ? "Edit Entry" : "New Entry"}</h3>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label className="text-[#d1d4dc]">Trading Pair</Label>
                        <Input
                          value={formData.pair}
                          onChange={(e) => setFormData({ ...formData, pair: e.target.value })}
                          placeholder="EUR/USD-OTC"
                          className="bg-[#1e222d] border-[#2a2e39]"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-[#d1d4dc]">Direction</Label>
                        <Select
                          value={formData.direction}
                          onValueChange={(v: any) => setFormData({ ...formData, direction: v })}
                        >
                          <SelectTrigger className="bg-[#1e222d] border-[#2a2e39]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="UP">UP (Call)</SelectItem>
                            <SelectItem value="DOWN">DOWN (Put)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="space-y-2">
                        <Label className="text-[#d1d4dc]">Entry Price</Label>
                        <Input
                          type="number"
                          value={formData.entryPrice}
                          onChange={(e) => setFormData({ ...formData, entryPrice: e.target.value })}
                          placeholder="1.1000"
                          step="0.0001"
                          className="bg-[#1e222d] border-[#2a2e39]"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-[#d1d4dc]">Exit Price</Label>
                        <Input
                          type="number"
                          value={formData.exitPrice}
                          onChange={(e) => setFormData({ ...formData, exitPrice: e.target.value })}
                          placeholder="1.1050"
                          step="0.0001"
                          className="bg-[#1e222d] border-[#2a2e39]"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-[#d1d4dc]">P/L</Label>
                        <Input
                          type="number"
                          value={formData.profitLoss}
                          onChange={(e) => setFormData({ ...formData, profitLoss: e.target.value })}
                          placeholder="50.00"
                          step="0.01"
                          className="bg-[#1e222d] border-[#2a2e39]"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-[#d1d4dc]">Outcome</Label>
                      <Select
                        value={formData.outcome}
                        onValueChange={(v: any) => setFormData({ ...formData, outcome: v })}
                      >
                        <SelectTrigger className="bg-[#1e222d] border-[#2a2e39]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="win">Win</SelectItem>
                          <SelectItem value="loss">Loss</SelectItem>
                          <SelectItem value="breakeven">Breakeven</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-[#d1d4dc]">Trade Notes</Label>
                      <Textarea
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="What was your reasoning? What did you observe?"
                        className="bg-[#1e222d] border-[#2a2e39] min-h-20"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-[#d1d4dc]">Lessons Learned</Label>
                      <Textarea
                        value={formData.lessonsLearned}
                        onChange={(e) => setFormData({ ...formData, lessonsLearned: e.target.value })}
                        placeholder="What did you learn from this trade?"
                        className="bg-[#1e222d] border-[#2a2e39] min-h-20"
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button onClick={handleSubmit} className="flex-1 bg-[#26a69a] hover:bg-[#26a69a]/80">
                        <Save className="h-4 w-4 mr-2" />
                        {editingId ? "Update" : "Save"} Entry
                      </Button>
                      <Button
                        onClick={() => {
                          setShowAddForm(false)
                          setEditingId(null)
                          setFormData({
                            pair: "",
                            direction: "UP",
                            entryPrice: "",
                            exitPrice: "",
                            outcome: "win",
                            profitLoss: "",
                            notes: "",
                            lessonsLearned: "",
                          })
                        }}
                        variant="outline"
                        className="border-[#2a2e39] hover:bg-[#2a2e39]"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {entries.length === 0 && !showAddForm && (
            <div className="text-center py-12 bg-[#1e222d] border border-[#2a2e39] rounded">
              <BookOpen className="h-12 w-12 text-[#787b86] mx-auto mb-3" />
              <p className="text-[#787b86]">No journal entries yet</p>
              <p className="text-sm text-[#787b86] mt-1">Start documenting your trades to improve your performance</p>
            </div>
          )}

          {entries.map((entry) => (
            <Card key={entry.id} className="bg-[#131722] border-[#2a2e39] p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Badge
                    className={`${
                      entry.direction === "UP" ? "bg-[#4ade80]/20 text-[#4ade80]" : "bg-[#ef5350]/20 text-[#ef5350]"
                    }`}
                  >
                    {entry.direction === "UP" ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    )}
                    {entry.direction}
                  </Badge>
                  <span className="font-semibold text-white">{entry.pair}</span>
                  {entry.outcome && (
                    <Badge
                      className={`${
                        entry.outcome === "win"
                          ? "bg-[#26a69a]/20 text-[#26a69a]"
                          : entry.outcome === "loss"
                            ? "bg-[#ef5350]/20 text-[#ef5350]"
                            : "bg-[#787b86]/20 text-[#787b86]"
                      }`}
                    >
                      {entry.outcome.toUpperCase()}
                    </Badge>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleEdit(entry)}
                    className="text-[#2962ff] hover:bg-[#2962ff]/20"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(entry.id)}
                    className="text-[#ef5350] hover:bg-[#ef5350]/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mb-3">
                {entry.entryPrice && (
                  <div>
                    <p className="text-[#787b86]">Entry</p>
                    <p className="text-white font-mono">{entry.entryPrice.toFixed(4)}</p>
                  </div>
                )}
                {entry.exitPrice && (
                  <div>
                    <p className="text-[#787b86]">Exit</p>
                    <p className="text-white font-mono">{entry.exitPrice.toFixed(4)}</p>
                  </div>
                )}
                {entry.profitLoss !== undefined && (
                  <div>
                    <p className="text-[#787b86]">P/L</p>
                    <p className={`font-mono ${entry.profitLoss >= 0 ? "text-[#26a69a]" : "text-[#ef5350]"}`}>
                      {entry.profitLoss >= 0 ? "+" : ""}
                      {entry.profitLoss.toFixed(2)}
                    </p>
                  </div>
                )}
                <div>
                  <p className="text-[#787b86]">Date</p>
                  <p className="text-white">{new Date(entry.timestamp).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div>
                  <p className="text-xs text-[#787b86] mb-1">Notes:</p>
                  <p className="text-sm text-[#d1d4dc]">{entry.notes}</p>
                </div>
                {entry.lessonsLearned && (
                  <div>
                    <p className="text-xs text-[#787b86] mb-1">Lessons Learned:</p>
                    <p className="text-sm text-[#d1d4dc] italic">{entry.lessonsLearned}</p>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
