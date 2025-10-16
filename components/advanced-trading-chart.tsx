"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, Volume2, BarChart3 } from "lucide-react"

interface MarketData {
  timestamp: number
  open: number
  high: number
  low: number
  close: number
  volume: number
}

interface AdvancedTradingChartProps {
  data: MarketData[]
  pair: string
  isConnected: boolean
  isLoading: boolean
}

export default function AdvancedTradingChart({ data, pair, isConnected, isLoading }: AdvancedTradingChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const volumeCanvasRef = useRef<HTMLCanvasElement>(null)
  const [showVolume, setShowVolume] = useState(true)
  const [showIndicators, setShowIndicators] = useState(true)
  const [timeframe, setTimeframe] = useState("1m")

  useEffect(() => {
    if (!canvasRef.current || data.length === 0) return
    drawChart()
  }, [data, pair, showVolume, showIndicators])

  useEffect(() => {
    if (!volumeCanvasRef.current || data.length === 0) return
    drawVolumeChart()
  }, [data, showVolume])

  const drawChart = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * window.devicePixelRatio
    canvas.height = rect.height * window.devicePixelRatio
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)

    // Clear canvas
    const gradient = ctx.createLinearGradient(0, 0, 0, rect.height)
    gradient.addColorStop(0, "#0f172a")
    gradient.addColorStop(1, "#1e293b")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, rect.width, rect.height)

    if (data.length < 2) return

    // Calculate dimensions
    const padding = 60
    const chartWidth = rect.width - padding * 2
    const chartHeight = rect.height - padding * 2

    // Find price range
    const visibleCandles = Math.min(100, data.length)
    const recentData = data.slice(-visibleCandles)
    const prices = recentData.flatMap((d) => [d.high, d.low])
    const minPrice = Math.min(...prices)
    const maxPrice = Math.max(...prices)
    const priceRange = maxPrice - minPrice
    const priceBuffer = priceRange * 0.1
    const adjustedMin = minPrice - priceBuffer
    const adjustedMax = maxPrice + priceBuffer
    const adjustedRange = adjustedMax - adjustedMin

    // Draw advanced grid
    drawAdvancedGrid(ctx, rect, padding, chartWidth, chartHeight, adjustedMin, adjustedMax, adjustedRange)

    // Draw candlesticks with enhanced styling
    drawEnhancedCandlesticks(
      ctx,
      recentData,
      padding,
      chartWidth,
      chartHeight,
      adjustedMin,
      adjustedRange,
      visibleCandles,
    )

    // Draw technical indicators if enabled
    if (showIndicators) {
      drawMovingAverages(ctx, recentData, padding, chartWidth, chartHeight, adjustedMin, adjustedRange, visibleCandles)
      drawBollingerBands(ctx, recentData, padding, chartWidth, chartHeight, adjustedMin, adjustedRange, visibleCandles)
    }

    // Draw current price line with animation effect
    drawCurrentPriceLine(ctx, rect, padding, chartWidth, chartHeight, adjustedMin, adjustedRange, recentData)

    // Draw price labels
    drawPriceLabels(ctx, rect, padding, chartHeight, adjustedMin, adjustedMax)
  }

  const drawAdvancedGrid = (
    ctx: CanvasRenderingContext2D,
    rect: DOMRect,
    padding: number,
    chartWidth: number,
    chartHeight: number,
    minPrice: number,
    maxPrice: number,
    priceRange: number,
  ) => {
    ctx.strokeStyle = "#374151"
    ctx.lineWidth = 0.5

    // Horizontal grid lines with Fibonacci levels
    const fibLevels = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1]
    fibLevels.forEach((level, index) => {
      const y = padding + chartHeight * (1 - level)
      const price = minPrice + priceRange * level

      ctx.beginPath()
      ctx.moveTo(padding, y)
      ctx.lineTo(rect.width - padding, y)
      ctx.stroke()

      // Price labels with better formatting
      ctx.fillStyle = index === 3 ? "#fbbf24" : "#9ca3af" // Highlight 50% level
      ctx.font = "11px 'SF Mono', monospace"
      ctx.textAlign = "right"
      ctx.fillText(price.toFixed(5), padding - 8, y + 4)
    })

    // Vertical grid lines with time labels
    const timeIntervals = 10
    for (let i = 0; i <= timeIntervals; i++) {
      const x = padding + (chartWidth / timeIntervals) * i
      ctx.strokeStyle = "#374151"
      ctx.beginPath()
      ctx.moveTo(x, padding)
      ctx.lineTo(x, rect.height - padding)
      ctx.stroke()
    }
  }

  const drawEnhancedCandlesticks = (
    ctx: CanvasRenderingContext2D,
    candles: MarketData[],
    padding: number,
    chartWidth: number,
    chartHeight: number,
    minPrice: number,
    priceRange: number,
    visibleCandles: number,
  ) => {
    const candleWidth = chartWidth / visibleCandles
    const bodyWidth = candleWidth * 0.7

    candles.forEach((candle, index) => {
      const x = padding + index * candleWidth + candleWidth / 2

      // Calculate y positions
      const openY = padding + ((minPrice + priceRange - candle.open) / priceRange) * chartHeight
      const closeY = padding + ((minPrice + priceRange - candle.close) / priceRange) * chartHeight
      const highY = padding + ((minPrice + priceRange - candle.high) / priceRange) * chartHeight
      const lowY = padding + ((minPrice + priceRange - candle.low) / priceRange) * chartHeight

      const isGreen = candle.close > candle.open
      const bodyColor = isGreen ? "#10b981" : "#ef4444"
      const wickColor = isGreen ? "#059669" : "#dc2626"
      const shadowColor = isGreen ? "#10b98120" : "#ef444420"

      // Draw shadow for depth
      ctx.fillStyle = shadowColor
      ctx.fillRect(x - bodyWidth / 2 + 1, Math.min(openY, closeY) + 1, bodyWidth, Math.abs(closeY - openY) || 1)

      // Draw wick with gradient
      const wickGradient = ctx.createLinearGradient(x, highY, x, lowY)
      wickGradient.addColorStop(0, wickColor)
      wickGradient.addColorStop(0.5, wickColor + "80")
      wickGradient.addColorStop(1, wickColor)

      ctx.strokeStyle = wickGradient
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.moveTo(x, highY)
      ctx.lineTo(x, lowY)
      ctx.stroke()

      // Draw body with gradient
      const bodyGradient = ctx.createLinearGradient(
        x - bodyWidth / 2,
        Math.min(openY, closeY),
        x + bodyWidth / 2,
        Math.max(openY, closeY),
      )
      bodyGradient.addColorStop(0, bodyColor)
      bodyGradient.addColorStop(1, bodyColor + "CC")

      ctx.fillStyle = bodyGradient
      ctx.fillRect(x - bodyWidth / 2, Math.min(openY, closeY), bodyWidth, Math.abs(closeY - openY) || 1)

      // Draw body border
      ctx.strokeStyle = bodyColor
      ctx.lineWidth = 1
      ctx.strokeRect(x - bodyWidth / 2, Math.min(openY, closeY), bodyWidth, Math.abs(closeY - openY) || 1)
    })
  }

  const drawMovingAverages = (
    ctx: CanvasRenderingContext2D,
    candles: MarketData[],
    padding: number,
    chartWidth: number,
    chartHeight: number,
    minPrice: number,
    priceRange: number,
    visibleCandles: number,
  ) => {
    if (candles.length < 20) return

    const candleWidth = chartWidth / visibleCandles
    const closes = candles.map((c) => c.close)

    // SMA 20
    const sma20 = []
    for (let i = 19; i < closes.length; i++) {
      const sum = closes.slice(i - 19, i + 1).reduce((a, b) => a + b, 0)
      sma20.push(sum / 20)
    }

    // EMA 12
    const ema12 = []
    let emaValue = closes[0]
    const multiplier = 2 / (12 + 1)
    for (let i = 0; i < closes.length; i++) {
      emaValue = closes[i] * multiplier + emaValue * (1 - multiplier)
      ema12.push(emaValue)
    }

    // Draw SMA 20
    ctx.strokeStyle = "#fbbf24"
    ctx.lineWidth = 2
    ctx.beginPath()
    sma20.forEach((price, index) => {
      const x = padding + (index + 19) * candleWidth + candleWidth / 2
      const y = padding + ((minPrice + priceRange - price) / priceRange) * chartHeight
      if (index === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.stroke()

    // Draw EMA 12
    ctx.strokeStyle = "#8b5cf6"
    ctx.lineWidth = 2
    ctx.beginPath()
    ema12.forEach((price, index) => {
      const x = padding + index * candleWidth + candleWidth / 2
      const y = padding + ((minPrice + priceRange - price) / priceRange) * chartHeight
      if (index === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.stroke()
  }

  const drawBollingerBands = (
    ctx: CanvasRenderingContext2D,
    candles: MarketData[],
    padding: number,
    chartWidth: number,
    chartHeight: number,
    minPrice: number,
    priceRange: number,
    visibleCandles: number,
  ) => {
    if (candles.length < 20) return

    const candleWidth = chartWidth / visibleCandles
    const closes = candles.map((c) => c.close)
    const period = 20
    const stdDev = 2

    const bands = []
    for (let i = period - 1; i < closes.length; i++) {
      const slice = closes.slice(i - period + 1, i + 1)
      const sma = slice.reduce((a, b) => a + b, 0) / period
      const variance = slice.reduce((sum, price) => sum + Math.pow(price - sma, 2), 0) / period
      const standardDeviation = Math.sqrt(variance)

      bands.push({
        upper: sma + standardDeviation * stdDev,
        middle: sma,
        lower: sma - standardDeviation * stdDev,
      })
    }

    // Draw bands
    ctx.strokeStyle = "#6366f150"
    ctx.lineWidth = 1
    ctx.setLineDash([5, 5])

    // Upper band
    ctx.beginPath()
    bands.forEach((band, index) => {
      const x = padding + (index + period - 1) * candleWidth + candleWidth / 2
      const y = padding + ((minPrice + priceRange - band.upper) / priceRange) * chartHeight
      if (index === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.stroke()

    // Lower band
    ctx.beginPath()
    bands.forEach((band, index) => {
      const x = padding + (index + period - 1) * candleWidth + candleWidth / 2
      const y = padding + ((minPrice + priceRange - band.lower) / priceRange) * chartHeight
      if (index === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.stroke()

    ctx.setLineDash([])
  }

  const drawCurrentPriceLine = (
    ctx: CanvasRenderingContext2D,
    rect: DOMRect,
    padding: number,
    chartWidth: number,
    chartHeight: number,
    minPrice: number,
    priceRange: number,
    candles: MarketData[],
  ) => {
    if (candles.length === 0) return

    const currentPrice = candles[candles.length - 1].close
    const currentY = padding + ((minPrice + priceRange - currentPrice) / priceRange) * chartHeight

    // Animated dashed line
    ctx.strokeStyle = "#3b82f6"
    ctx.lineWidth = 2
    ctx.setLineDash([8, 4])
    ctx.beginPath()
    ctx.moveTo(padding, currentY)
    ctx.lineTo(rect.width - padding, currentY)
    ctx.stroke()
    ctx.setLineDash([])

    // Price label with background
    const priceText = currentPrice.toFixed(5)
    ctx.font = "bold 12px 'SF Mono', monospace"
    const textWidth = ctx.measureText(priceText).width

    ctx.fillStyle = "#3b82f6"
    ctx.fillRect(rect.width - padding - textWidth - 16, currentY - 12, textWidth + 12, 24)

    ctx.fillStyle = "white"
    ctx.textAlign = "left"
    ctx.fillText(priceText, rect.width - padding - textWidth - 10, currentY + 4)
  }

  const drawPriceLabels = (
    ctx: CanvasRenderingContext2D,
    rect: DOMRect,
    padding: number,
    chartHeight: number,
    minPrice: number,
    maxPrice: number,
  ) => {
    const priceRange = maxPrice - minPrice
    const levels = 8

    for (let i = 0; i <= levels; i++) {
      const price = minPrice + (priceRange / levels) * i
      const y = padding + chartHeight - (chartHeight / levels) * i

      ctx.fillStyle = "#64748b"
      ctx.font = "10px 'SF Mono', monospace"
      ctx.textAlign = "right"
      ctx.fillText(price.toFixed(5), padding - 8, y + 3)
    }
  }

  const drawVolumeChart = () => {
    const canvas = volumeCanvasRef.current
    if (!canvas || !showVolume) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * window.devicePixelRatio
    canvas.height = rect.height * window.devicePixelRatio
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)

    // Clear canvas
    ctx.fillStyle = "#1e293b"
    ctx.fillRect(0, 0, rect.width, rect.height)

    if (data.length < 2) return

    const padding = 60
    const chartWidth = rect.width - padding * 2
    const chartHeight = rect.height - 20

    const visibleCandles = Math.min(100, data.length)
    const recentData = data.slice(-visibleCandles)
    const volumes = recentData.map((d) => d.volume)
    const maxVolume = Math.max(...volumes)

    const candleWidth = chartWidth / visibleCandles

    recentData.forEach((candle, index) => {
      const x = padding + index * candleWidth
      const height = (candle.volume / maxVolume) * chartHeight
      const y = chartHeight - height

      const isGreen = candle.close > candle.open
      const color = isGreen ? "#10b98160" : "#ef444460"

      ctx.fillStyle = color
      ctx.fillRect(x, y, candleWidth * 0.8, height)
    })
  }

  const getCurrentPriceChange = () => {
    if (data.length < 2) return { change: 0, percentage: 0 }

    const current = data[data.length - 1].close
    const previous = data[data.length - 2].close
    const change = current - previous
    const percentage = (change / previous) * 100

    return { change, percentage }
  }

  const { change, percentage } = getCurrentPriceChange()

  return (
    <div className="space-y-4">
      {/* Chart Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h3 className="text-xl font-bold text-white">{pair}</h3>
          {data.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-2xl font-mono text-white">{data[data.length - 1]?.close.toFixed(5)}</span>
              <div className={`flex items-center gap-1 ${change >= 0 ? "text-green-400" : "text-red-400"}`}>
                {change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                <span className="font-mono text-sm">
                  {change >= 0 ? "+" : ""}
                  {change.toFixed(5)} ({percentage >= 0 ? "+" : ""}
                  {percentage.toFixed(2)}%)
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div
            className={`flex items-center gap-1 text-xs px-2 py-1 rounded ${
              isConnected ? "bg-green-900/50 text-green-400" : "bg-yellow-900/50 text-yellow-400"
            }`}
          >
            <div className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-400" : "bg-yellow-400"} animate-pulse`} />
            {isConnected ? "LIVE" : "SIM"}
          </div>

          <Button
            onClick={() => setShowVolume(!showVolume)}
            variant="outline"
            size="sm"
            className="border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            <Volume2 className="h-4 w-4 mr-1" />
            Volume
          </Button>

          <Button
            onClick={() => setShowIndicators(!showIndicators)}
            variant="outline"
            size="sm"
            className="border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            <BarChart3 className="h-4 w-4 mr-1" />
            Indicators
          </Button>
        </div>
      </div>

      {/* Main Chart */}
      <div className="relative">
        <canvas
          ref={canvasRef}
          className="w-full bg-slate-900 rounded-lg border border-slate-700"
          style={{ width: "100%", height: "400px" }}
        />
        {isLoading && (
          <div className="absolute inset-0 bg-slate-900/80 flex items-center justify-center rounded-lg">
            <div className="text-white text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400 mx-auto mb-2" />
              <p>Loading market data...</p>
            </div>
          </div>
        )}
      </div>

      {/* Volume Chart */}
      {showVolume && (
        <div className="relative">
          <canvas
            ref={volumeCanvasRef}
            className="w-full bg-slate-900 rounded-lg border border-slate-700"
            style={{ width: "100%", height: "120px" }}
          />
          <div className="absolute top-2 left-4 text-xs text-slate-400">Volume</div>
        </div>
      )}

      {/* Chart Legend */}
      {showIndicators && (
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-1">
            <div className="w-3 h-0.5 bg-yellow-400" />
            <span>SMA(20)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-0.5 bg-purple-400" />
            <span>EMA(12)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-0.5 bg-indigo-400 opacity-50" style={{ borderStyle: "dashed" }} />
            <span>Bollinger Bands</span>
          </div>
        </div>
      )}
    </div>
  )
}
