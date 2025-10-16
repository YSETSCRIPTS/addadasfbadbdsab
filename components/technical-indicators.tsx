"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface MarketData {
  timestamp: number
  open: number
  high: number
  low: number
  close: number
  volume: number
}

interface TechnicalIndicatorsProps {
  data: MarketData[]
}

export default function TechnicalIndicators({ data }: TechnicalIndicatorsProps) {
  if (data.length < 20) {
    return (
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Technical Indicators</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-slate-400">Insufficient data for analysis</p>
        </CardContent>
      </Card>
    )
  }

  const closes = data.map((d) => d.close)

  // Calculate indicators
  const rsi = calculateRSI(closes)
  const macd = calculateMACD(closes)
  const sma20 = calculateSMA(closes, 20)
  const ema12 = calculateEMA(closes, 12)
  const currentPrice = closes[closes.length - 1]

  const bollinger = calculateBollingerBands(closes, 20, 2)

  function calculateRSI(prices: number[], period = 14) {
    if (prices.length < period + 1) return 50

    let gains = 0,
      losses = 0
    for (let i = 1; i <= period; i++) {
      const change = prices[prices.length - i] - prices[prices.length - i - 1]
      if (change > 0) gains += change
      else losses -= change
    }

    const avgGain = gains / period
    const avgLoss = losses / period
    const rs = avgGain / avgLoss
    return 100 - 100 / (1 + rs)
  }

  function calculateMACD(prices: number[]) {
    if (prices.length < 26) return 0

    const ema12 = calculateEMA(prices, 12)
    const ema26 = calculateEMA(prices, 26)
    return ema12 - ema26
  }

  function calculateSMA(prices: number[], period: number) {
    if (prices.length < period) return prices[prices.length - 1]
    const sum = prices.slice(-period).reduce((a, b) => a + b, 0)
    return sum / period
  }

  function calculateEMA(prices: number[], period: number) {
    if (prices.length < period) return prices[prices.length - 1]

    const multiplier = 2 / (period + 1)
    let ema = prices[0]

    for (let i = 1; i < prices.length; i++) {
      ema = prices[i] * multiplier + ema * (1 - multiplier)
    }

    return ema
  }

  function calculateBollingerBands(prices: number[], period: number, stdDev: number) {
    const sma = calculateSMA(prices, period)
    const recentPrices = prices.slice(-period)
    const variance = recentPrices.reduce((sum, price) => sum + Math.pow(price - sma, 2), 0) / period
    const standardDeviation = Math.sqrt(variance)

    return {
      upper: sma + standardDeviation * stdDev,
      middle: sma,
      lower: sma - standardDeviation * stdDev,
    }
  }

  const getRSISignal = (rsi: number) => {
    if (rsi < 30) return { signal: "BUY", color: "text-green-400", icon: TrendingUp }
    if (rsi > 70) return { signal: "SELL", color: "text-red-400", icon: TrendingDown }
    return { signal: "NEUTRAL", color: "text-yellow-400", icon: Minus }
  }

  const getMACDSignal = (macd: number) => {
    if (macd > 0) return { signal: "BULLISH", color: "text-green-400", icon: TrendingUp }
    return { signal: "BEARISH", color: "text-red-400", icon: TrendingDown }
  }

  const getMASignal = (price: number, ma: number) => {
    if (price > ma) return { signal: "ABOVE", color: "text-green-400", icon: TrendingUp }
    return { signal: "BELOW", color: "text-red-400", icon: TrendingDown }
  }

  const rsiSignal = getRSISignal(rsi)
  const macdSignal = getMACDSignal(macd)
  const smaSignal = getMASignal(currentPrice, sma20)
  const emaSignal = getMASignal(currentPrice, ema12)

  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white">Technical Indicators</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* RSI */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-slate-300">RSI (14)</span>
            <div className="flex items-center gap-2">
              <rsiSignal.icon className={`h-4 w-4 ${rsiSignal.color}`} />
              <span className={`font-semibold ${rsiSignal.color}`}>{rsiSignal.signal}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Progress value={rsi} className="flex-1" />
            <span className="text-white font-mono text-sm w-12">{rsi.toFixed(1)}</span>
          </div>
          <div className="flex justify-between text-xs text-slate-400">
            <span>Oversold (30)</span>
            <span>Overbought (70)</span>
          </div>
        </div>

        {/* MACD */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-slate-300">MACD</span>
            <div className="flex items-center gap-2">
              <macdSignal.icon className={`h-4 w-4 ${macdSignal.color}`} />
              <span className={`font-semibold ${macdSignal.color}`}>{macdSignal.signal}</span>
            </div>
          </div>
          <div className="text-white font-mono text-sm">
            {macd > 0 ? "+" : ""}
            {(macd * 1000).toFixed(3)}
          </div>
        </div>

        {/* Moving Averages */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-300 text-sm">SMA (20)</span>
              <smaSignal.icon className={`h-4 w-4 ${smaSignal.color}`} />
            </div>
            <div className="text-white font-mono text-sm">{sma20.toFixed(4)}</div>
            <div className={`text-xs ${smaSignal.color}`}>Price {smaSignal.signal}</div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-300 text-sm">EMA (12)</span>
              <emaSignal.icon className={`h-4 w-4 ${emaSignal.color}`} />
            </div>
            <div className="text-white font-mono text-sm">{ema12.toFixed(4)}</div>
            <div className={`text-xs ${emaSignal.color}`}>Price {emaSignal.signal}</div>
          </div>
        </div>

        {/* Bollinger Bands */}
        <div className="space-y-2">
          <span className="text-slate-300">Bollinger Bands (20, 2)</span>
          <div className="space-y-1 text-sm font-mono">
            <div className="flex justify-between">
              <span className="text-slate-400">Upper:</span>
              <span className="text-red-400">{bollinger.upper.toFixed(4)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Middle:</span>
              <span className="text-yellow-400">{bollinger.middle.toFixed(4)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Lower:</span>
              <span className="text-green-400">{bollinger.lower.toFixed(4)}</span>
            </div>
          </div>
          <div className="text-xs text-slate-400">
            Current: {currentPrice.toFixed(4)}
            {currentPrice > bollinger.upper && " (Above Upper Band)"}
            {currentPrice < bollinger.lower && " (Below Lower Band)"}
            {currentPrice >= bollinger.lower && currentPrice <= bollinger.upper && " (Within Bands)"}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
