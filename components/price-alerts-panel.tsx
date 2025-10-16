"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, Plus, Trash2, TrendingUp, TrendingDown, X } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { savePriceAlert, getPriceAlerts, deleteAlert, clearTriggeredAlerts, type PriceAlert } from "@/lib/price-alerts"

interface PriceAlertsPanelProps {
  pairs: string[]
  onClose: () => void
}

export default function PriceAlertsPanel({ pairs, onClose }: PriceAlertsPanelProps) {
  const [alerts, setAlerts] = useState<PriceAlert[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [selectedPair, setSelectedPair] = useState(pairs[0])
  const [targetPrice, setTargetPrice] = useState("")
  const [condition, setCondition] = useState<"above" | "below">("above")
  const [note, setNote] = useState("")

  useEffect(() => {
    loadAlerts()
  }, [])

  const loadAlerts = () => {
    setAlerts(getPriceAlerts())
  }

  const handleAddAlert = () => {
    if (!targetPrice || Number.parseFloat(targetPrice) <= 0) {
      alert("Please enter a valid target price")
      return
    }

    savePriceAlert({
      pair: selectedPair,
      targetPrice: Number.parseFloat(targetPrice),
      condition,
      note,
    })

    setTargetPrice("")
    setNote("")
    setShowAddForm(false)
    loadAlerts()
  }

  const handleDeleteAlert = (alertId: string) => {
    deleteAlert(alertId)
    loadAlerts()
  }

  const handleClearTriggered = () => {
    clearTriggeredAlerts()
    loadAlerts()
  }

  const activeAlerts = alerts.filter((a) => !a.triggered)
  const triggeredAlerts = alerts.filter((a) => a.triggered)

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
        className="bg-[#1e222d] border border-[#2a2e39] rounded-lg max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#2a2e39]">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-[#2962ff]" />
            <h2 className="text-lg font-semibold text-white">Price Alerts</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="text-[#787b86] hover:text-white">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Add Alert Button */}
          {!showAddForm && (
            <Button onClick={() => setShowAddForm(true)} className="w-full bg-[#2962ff] hover:bg-[#1e53e5]">
              <Plus className="h-4 w-4 mr-2" />
              Add Price Alert
            </Button>
          )}

          {/* Add Alert Form */}
          <AnimatePresence>
            {showAddForm && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
              >
                <Card className="bg-[#131722] border-[#2a2e39] p-4">
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label className="text-[#d1d4dc]">Trading Pair</Label>
                      <Select value={selectedPair} onValueChange={setSelectedPair}>
                        <SelectTrigger className="bg-[#1e222d] border-[#2a2e39]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {pairs.map((pair) => (
                            <SelectItem key={pair} value={pair}>
                              {pair}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label className="text-[#d1d4dc]">Target Price</Label>
                        <Input
                          type="number"
                          value={targetPrice}
                          onChange={(e) => setTargetPrice(e.target.value)}
                          placeholder="1.1000"
                          step="0.0001"
                          className="bg-[#1e222d] border-[#2a2e39]"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-[#d1d4dc]">Condition</Label>
                        <Select value={condition} onValueChange={(v: any) => setCondition(v)}>
                          <SelectTrigger className="bg-[#1e222d] border-[#2a2e39]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="above">Above</SelectItem>
                            <SelectItem value="below">Below</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-[#d1d4dc]">Note (Optional)</Label>
                      <Input
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Resistance level"
                        className="bg-[#1e222d] border-[#2a2e39]"
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button onClick={handleAddAlert} className="flex-1 bg-[#26a69a] hover:bg-[#26a69a]/80">
                        Create Alert
                      </Button>
                      <Button
                        onClick={() => setShowAddForm(false)}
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

          {/* Active Alerts */}
          {activeAlerts.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-white">Active Alerts ({activeAlerts.length})</h3>
              {activeAlerts.map((alert) => (
                <Card key={alert.id} className="bg-[#131722] border-[#2a2e39] p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-white">{alert.pair}</span>
                        <Badge
                          variant="outline"
                          className={`${
                            alert.condition === "above"
                              ? "border-[#26a69a] text-[#26a69a]"
                              : "border-[#ef5350] text-[#ef5350]"
                          }`}
                        >
                          {alert.condition === "above" ? (
                            <TrendingUp className="h-3 w-3 mr-1" />
                          ) : (
                            <TrendingDown className="h-3 w-3 mr-1" />
                          )}
                          {alert.condition} {alert.targetPrice.toFixed(4)}
                        </Badge>
                      </div>
                      {alert.note && <p className="text-xs text-[#787b86]">{alert.note}</p>}
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDeleteAlert(alert.id)}
                      className="text-[#ef5350] hover:bg-[#ef5350]/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Triggered Alerts */}
          {triggeredAlerts.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">Triggered Alerts ({triggeredAlerts.length})</h3>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleClearTriggered}
                  className="text-[#787b86] hover:text-white"
                >
                  Clear All
                </Button>
              </div>
              {triggeredAlerts.map((alert) => (
                <Card key={alert.id} className="bg-[#131722] border-[#26a69a] p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-white">{alert.pair}</span>
                        <Badge className="bg-[#26a69a]/20 text-[#26a69a]">Triggered</Badge>
                      </div>
                      <p className="text-xs text-[#787b86]">
                        Target: {alert.targetPrice.toFixed(4)} ({alert.condition})
                      </p>
                      {alert.triggeredAt && (
                        <p className="text-xs text-[#787b86]">{new Date(alert.triggeredAt).toLocaleString()}</p>
                      )}
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleDeleteAlert(alert.id)}
                      className="text-[#ef5350] hover:bg-[#ef5350]/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {activeAlerts.length === 0 && triggeredAlerts.length === 0 && !showAddForm && (
            <div className="text-center py-8">
              <Bell className="h-12 w-12 text-[#787b86] mx-auto mb-3" />
              <p className="text-[#787b86]">No price alerts set</p>
              <p className="text-sm text-[#787b86] mt-1">
                Create an alert to get notified when price reaches your target
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
