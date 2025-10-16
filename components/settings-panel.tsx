"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X, Settings, Star, Bell, Eye, Zap, RotateCcw } from "lucide-react"
import { getUserSettings, saveUserSettings, resetUserSettings, type UserSettings } from "@/lib/user-settings"
import { Badge } from "@/components/ui/badge"

interface SettingsPanelProps {
  onClose: () => void
  availablePairs: string[]
}

export default function SettingsPanel({ onClose, availablePairs }: SettingsPanelProps) {
  const [settings, setSettings] = useState<UserSettings>(getUserSettings())
  const [hasChanges, setHasChanges] = useState(false)

  useEffect(() => {
    setSettings(getUserSettings())
  }, [])

  const handleSettingChange = (key: keyof UserSettings, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
    setHasChanges(true)
  }

  const handleSave = () => {
    saveUserSettings(settings)
    setHasChanges(false)
    onClose()
  }

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all settings to default?")) {
      resetUserSettings()
      setSettings(getUserSettings())
      setHasChanges(false)
    }
  }

  const handleToggleWatchlist = (pair: string) => {
    const newWatchlist = settings.watchlist.includes(pair)
      ? settings.watchlist.filter((p) => p !== pair)
      : [...settings.watchlist, pair]
    handleSettingChange("watchlist", newWatchlist)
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
        className="bg-[#1e222d] border border-[#2a2e39] rounded-lg max-w-3xl w-full max-h-[85vh] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#2a2e39]">
          <div className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-[#2962ff]" />
            <h2 className="text-lg font-semibold text-white">Settings & Preferences</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="text-[#787b86] hover:text-white">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Display Preferences */}
          <Card className="bg-[#131722] border-[#2a2e39] p-4">
            <div className="flex items-center gap-2 mb-4">
              <Eye className="h-4 w-4 text-[#2962ff]" />
              <h3 className="font-semibold text-white">Display Preferences</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-[#d1d4dc]">Compact Mode</Label>
                  <p className="text-xs text-[#787b86]">Reduce spacing and padding</p>
                </div>
                <Switch
                  checked={settings.compactMode}
                  onCheckedChange={(checked) => handleSettingChange("compactMode", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-[#d1d4dc]">Show Price Ticker</Label>
                  <p className="text-xs text-[#787b86]">Display live prices at the top</p>
                </div>
                <Switch
                  checked={settings.showPriceTicker}
                  onCheckedChange={(checked) => handleSettingChange("showPriceTicker", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-[#d1d4dc]">Show Advanced Metrics</Label>
                  <p className="text-xs text-[#787b86]">Display detailed technical indicators</p>
                </div>
                <Switch
                  checked={settings.showAdvancedMetrics}
                  onCheckedChange={(checked) => handleSettingChange("showAdvancedMetrics", checked)}
                />
              </div>
            </div>
          </Card>

          {/* Notifications */}
          <Card className="bg-[#131722] border-[#2a2e39] p-4">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="h-4 w-4 text-[#2962ff]" />
              <h3 className="font-semibold text-white">Notifications</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-[#d1d4dc]">Enable Notifications</Label>
                  <p className="text-xs text-[#787b86]">Master notification toggle</p>
                </div>
                <Switch
                  checked={settings.enableNotifications}
                  onCheckedChange={(checked) => handleSettingChange("enableNotifications", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-[#d1d4dc]">Sound Alerts</Label>
                  <p className="text-xs text-[#787b86]">Play sound for important events</p>
                </div>
                <Switch
                  checked={settings.enableSoundAlerts}
                  onCheckedChange={(checked) => handleSettingChange("enableSoundAlerts", checked)}
                  disabled={!settings.enableNotifications}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-[#d1d4dc]">Price Alerts</Label>
                  <p className="text-xs text-[#787b86]">Notify when price targets are hit</p>
                </div>
                <Switch
                  checked={settings.enablePriceAlerts}
                  onCheckedChange={(checked) => handleSettingChange("enablePriceAlerts", checked)}
                  disabled={!settings.enableNotifications}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-[#d1d4dc]">Signal Alerts</Label>
                  <p className="text-xs text-[#787b86]">Notify when new signals are generated</p>
                </div>
                <Switch
                  checked={settings.enableSignalAlerts}
                  onCheckedChange={(checked) => handleSettingChange("enableSignalAlerts", checked)}
                  disabled={!settings.enableNotifications}
                />
              </div>
            </div>
          </Card>

          {/* Trading Preferences */}
          <Card className="bg-[#131722] border-[#2a2e39] p-4">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="h-4 w-4 text-[#2962ff]" />
              <h3 className="font-semibold text-white">Trading Preferences</h3>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[#d1d4dc]">Default Timeframe</Label>
                <Select
                  value={settings.defaultTimeframe}
                  onValueChange={(value) => handleSettingChange("defaultTimeframe", value)}
                >
                  <SelectTrigger className="bg-[#1e222d] border-[#2a2e39]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["10s", "15s", "30s", "1M", "5M", "15M", "1H", "4H", "1D"].map((tf) => (
                      <SelectItem key={tf} value={tf}>
                        {tf}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-[#d1d4dc]">Default Risk Percentage</Label>
                <Input
                  type="number"
                  value={settings.defaultRiskPercentage}
                  onChange={(e) => handleSettingChange("defaultRiskPercentage", Number.parseFloat(e.target.value))}
                  className="bg-[#1e222d] border-[#2a2e39]"
                  min="0.1"
                  max="10"
                  step="0.1"
                />
                <p className="text-xs text-[#787b86]">Recommended: 1-2% per trade</p>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-[#d1d4dc]">Auto-refresh Signals</Label>
                  <p className="text-xs text-[#787b86]">Automatically update signals periodically</p>
                </div>
                <Switch
                  checked={settings.autoRefreshSignals}
                  onCheckedChange={(checked) => handleSettingChange("autoRefreshSignals", checked)}
                />
              </div>

              {settings.autoRefreshSignals && (
                <div className="space-y-2">
                  <Label className="text-[#d1d4dc]">Refresh Interval (seconds)</Label>
                  <Input
                    type="number"
                    value={settings.refreshInterval}
                    onChange={(e) => handleSettingChange("refreshInterval", Number.parseInt(e.target.value))}
                    className="bg-[#1e222d] border-[#2a2e39]"
                    min="30"
                    max="300"
                    step="30"
                  />
                </div>
              )}

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-[#d1d4dc]">Confirm Before Delete</Label>
                  <p className="text-xs text-[#787b86]">Ask for confirmation when deleting items</p>
                </div>
                <Switch
                  checked={settings.confirmBeforeDelete}
                  onCheckedChange={(checked) => handleSettingChange("confirmBeforeDelete", checked)}
                />
              </div>
            </div>
          </Card>

          {/* Watchlist */}
          <Card className="bg-[#131722] border-[#2a2e39] p-4">
            <div className="flex items-center gap-2 mb-4">
              <Star className="h-4 w-4 text-[#2962ff]" />
              <h3 className="font-semibold text-white">Watchlist</h3>
              <Badge variant="outline" className="border-[#2a2e39] text-[#787b86]">
                {settings.watchlist.length} pairs
              </Badge>
            </div>
            <p className="text-sm text-[#787b86] mb-3">Select your favorite trading pairs for quick access</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-64 overflow-y-auto">
              {availablePairs.map((pair) => (
                <Button
                  key={pair}
                  variant="outline"
                  size="sm"
                  onClick={() => handleToggleWatchlist(pair)}
                  className={`justify-start ${
                    settings.watchlist.includes(pair)
                      ? "bg-[#2962ff]/20 border-[#2962ff] text-[#2962ff]"
                      : "border-[#2a2e39] text-[#d1d4dc] hover:bg-[#2a2e39]"
                  }`}
                >
                  <Star className={`h-3 w-3 mr-2 ${settings.watchlist.includes(pair) ? "fill-current" : ""}`} />
                  {pair}
                </Button>
              ))}
            </div>
          </Card>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-4 border-t border-[#2a2e39]">
          <Button
            variant="outline"
            onClick={handleReset}
            className="border-[#2a2e39] text-[#ef5350] hover:bg-[#ef5350]/20 bg-transparent"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset to Default
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose} className="border-[#2a2e39] hover:bg-[#2a2e39] bg-transparent">
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-[#2962ff] hover:bg-[#1e53e5]">
              {hasChanges ? "Save Changes" : "Close"}
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
