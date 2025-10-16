"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Calculator, DollarSign, TrendingUp, TrendingDown, AlertCircle, Target } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface RiskCalculatorResults {
  positionSize: number
  maxLoss: number
  potentialProfit: number
  riskRewardRatio: number
  stopLossDistance: number
  takeProfitDistance: number
  recommendedLotSize: number
}

export default function RiskManagementCalculator() {
  const [accountBalance, setAccountBalance] = useState<string>("1000")
  const [riskPercentage, setRiskPercentage] = useState<string>("2")
  const [entryPrice, setEntryPrice] = useState<string>("")
  const [stopLoss, setStopLoss] = useState<string>("")
  const [takeProfit, setTakeProfit] = useState<string>("")
  const [results, setResults] = useState<RiskCalculatorResults | null>(null)

  const calculateRisk = () => {
    const balance = Number.parseFloat(accountBalance)
    const risk = Number.parseFloat(riskPercentage)
    const entry = Number.parseFloat(entryPrice)
    const sl = Number.parseFloat(stopLoss)
    const tp = Number.parseFloat(takeProfit)

    if (!balance || !risk || !entry || !sl) {
      alert("Please fill in all required fields")
      return
    }

    const maxLoss = (balance * risk) / 100
    const stopLossDistance = Math.abs(entry - sl)
    const takeProfitDistance = tp ? Math.abs(tp - entry) : 0
    const riskRewardRatio = takeProfitDistance > 0 ? takeProfitDistance / stopLossDistance : 0

    // Position size calculation (simplified for forex/crypto)
    const positionSize = maxLoss / stopLossDistance
    const potentialProfit = positionSize * takeProfitDistance

    // Lot size (standard lot = 100,000 units)
    const recommendedLotSize = positionSize / 100000

    setResults({
      positionSize,
      maxLoss,
      potentialProfit,
      riskRewardRatio,
      stopLossDistance,
      takeProfitDistance,
      recommendedLotSize,
    })
  }

  const resetCalculator = () => {
    setAccountBalance("1000")
    setRiskPercentage("2")
    setEntryPrice("")
    setStopLoss("")
    setTakeProfit("")
    setResults(null)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Calculator className="h-5 w-5 text-[#2962ff]" />
        <h3 className="text-lg font-semibold text-white">Risk Management Calculator</h3>
      </div>

      <Alert className="border-[#2a2e39] bg-[#1e222d]">
        <AlertCircle className="h-4 w-4 text-[#f7931a]" />
        <AlertDescription className="text-[#d1d4dc] text-sm">
          Never risk more than 1-2% of your account on a single trade. Proper risk management is essential for long-term
          success.
        </AlertDescription>
      </Alert>

      <Card className="bg-[#1e222d] border-[#2a2e39] p-4">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="balance" className="text-[#d1d4dc]">
                Account Balance ($)
              </Label>
              <Input
                id="balance"
                type="number"
                value={accountBalance}
                onChange={(e) => setAccountBalance(e.target.value)}
                className="bg-[#131722] border-[#2a2e39] text-white"
                placeholder="1000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="risk" className="text-[#d1d4dc]">
                Risk Per Trade (%)
              </Label>
              <Input
                id="risk"
                type="number"
                value={riskPercentage}
                onChange={(e) => setRiskPercentage(e.target.value)}
                className="bg-[#131722] border-[#2a2e39] text-white"
                placeholder="2"
                step="0.1"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="entry" className="text-[#d1d4dc]">
                Entry Price
              </Label>
              <Input
                id="entry"
                type="number"
                value={entryPrice}
                onChange={(e) => setEntryPrice(e.target.value)}
                className="bg-[#131722] border-[#2a2e39] text-white"
                placeholder="1.1000"
                step="0.0001"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sl" className="text-[#d1d4dc]">
                Stop Loss Price *
              </Label>
              <Input
                id="sl"
                type="number"
                value={stopLoss}
                onChange={(e) => setStopLoss(e.target.value)}
                className="bg-[#131722] border-[#2a2e39] text-white"
                placeholder="1.0950"
                step="0.0001"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="tp" className="text-[#d1d4dc]">
                Take Profit Price (Optional)
              </Label>
              <Input
                id="tp"
                type="number"
                value={takeProfit}
                onChange={(e) => setTakeProfit(e.target.value)}
                className="bg-[#131722] border-[#2a2e39] text-white"
                placeholder="1.1100"
                step="0.0001"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={calculateRisk} className="flex-1 bg-[#2962ff] hover:bg-[#1e53e5]">
              <Calculator className="h-4 w-4 mr-2" />
              Calculate
            </Button>
            <Button
              onClick={resetCalculator}
              variant="outline"
              className="border-[#2a2e39] hover:bg-[#2a2e39] bg-transparent"
            >
              Reset
            </Button>
          </div>
        </div>
      </Card>

      {results && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
          <h4 className="text-sm font-semibold text-white">Results</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Card className="bg-[#1e222d] border-[#2a2e39] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#787b86]">Maximum Loss</p>
                  <p className="text-xl font-bold text-[#ef5350]">${results.maxLoss.toFixed(2)}</p>
                  <p className="text-xs text-[#787b86] mt-1">{riskPercentage}% of account</p>
                </div>
                <TrendingDown className="h-8 w-8 text-[#ef5350]" />
              </div>
            </Card>

            <Card className="bg-[#1e222d] border-[#2a2e39] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#787b86]">Potential Profit</p>
                  <p className="text-xl font-bold text-[#26a69a]">
                    {results.potentialProfit > 0 ? `$${results.potentialProfit.toFixed(2)}` : "N/A"}
                  </p>
                  <p className="text-xs text-[#787b86] mt-1">
                    {results.potentialProfit > 0
                      ? `${((results.potentialProfit / Number.parseFloat(accountBalance)) * 100).toFixed(2)}% of account`
                      : "Set take profit"}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-[#26a69a]" />
              </div>
            </Card>

            <Card className="bg-[#1e222d] border-[#2a2e39] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#787b86]">Position Size</p>
                  <p className="text-xl font-bold text-white">{results.positionSize.toFixed(2)}</p>
                  <p className="text-xs text-[#787b86] mt-1">Units</p>
                </div>
                <DollarSign className="h-8 w-8 text-[#2962ff]" />
              </div>
            </Card>

            <Card className="bg-[#1e222d] border-[#2a2e39] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#787b86]">Risk/Reward Ratio</p>
                  <p className="text-xl font-bold text-white">
                    {results.riskRewardRatio > 0 ? `1:${results.riskRewardRatio.toFixed(2)}` : "N/A"}
                  </p>
                  <p className="text-xs text-[#787b86] mt-1">
                    {results.riskRewardRatio >= 2
                      ? "Excellent"
                      : results.riskRewardRatio >= 1.5
                        ? "Good"
                        : "Set take profit"}
                  </p>
                </div>
                <Target className={`h-8 w-8 ${results.riskRewardRatio >= 2 ? "text-[#26a69a]" : "text-[#787b86]"}`} />
              </div>
            </Card>
          </div>

          <Card className="bg-[#1e222d] border-[#2a2e39] p-4">
            <div className="space-y-2">
              <h5 className="text-sm font-semibold text-white">Trade Details</h5>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-[#787b86]">Stop Loss Distance</p>
                  <p className="text-white font-mono">{results.stopLossDistance.toFixed(4)} pips</p>
                </div>
                <div>
                  <p className="text-[#787b86]">Take Profit Distance</p>
                  <p className="text-white font-mono">
                    {results.takeProfitDistance > 0 ? `${results.takeProfitDistance.toFixed(4)} pips` : "Not set"}
                  </p>
                </div>
                <div>
                  <p className="text-[#787b86]">Recommended Lot Size</p>
                  <p className="text-white font-mono">{results.recommendedLotSize.toFixed(2)} lots</p>
                </div>
                <div>
                  <p className="text-[#787b86]">Risk Amount</p>
                  <p className="text-white font-mono">${results.maxLoss.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </Card>

          {results.riskRewardRatio > 0 && results.riskRewardRatio < 1.5 && (
            <Alert className="border-[#f7931a] bg-[#f7931a]/10">
              <AlertCircle className="h-4 w-4 text-[#f7931a]" />
              <AlertDescription className="text-[#d1d4dc] text-sm">
                <strong className="text-[#f7931a]">Warning:</strong> Your risk/reward ratio is below 1.5:1. Consider
                adjusting your take profit to improve your risk/reward.
              </AlertDescription>
            </Alert>
          )}
        </motion.div>
      )}
    </div>
  )
}
