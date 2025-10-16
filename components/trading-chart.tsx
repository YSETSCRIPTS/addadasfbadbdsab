"use client"

import { useEffect, useRef } from "react"

interface MarketData {
  timestamp: number
  open: number
  high: number
  low: number
  close: number
  volume: number
}

interface TradingChartProps {
  data: MarketData[]
  pair: string
}

export default function TradingChart({ data, pair }: TradingChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current || data.length === 0) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * window.devicePixelRatio
    canvas.height = rect.height * window.devicePixelRatio
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)

    // Clear canvas
    ctx.fillStyle = "#1e293b"
    ctx.fillRect(0, 0, rect.width, rect.height)

    if (data.length < 2) return

    // Calculate dimensions
    const padding = 40
    const chartWidth = rect.width - padding * 2
    const chartHeight = rect.height - padding * 2

    // Find price range
    const prices = data.flatMap((d) => [d.high, d.low])
    const minPrice = Math.min(...prices)
    const maxPrice = Math.max(...prices)
    const priceRange = maxPrice - minPrice

    // Draw grid
    ctx.strokeStyle = "#374151"
    ctx.lineWidth = 1

    // Horizontal grid lines
    for (let i = 0; i <= 5; i++) {
      const y = padding + (chartHeight / 5) * i
      ctx.beginPath()
      ctx.moveTo(padding, y)
      ctx.lineTo(rect.width - padding, y)
      ctx.stroke()

      // Price labels
      const price = maxPrice - (priceRange / 5) * i
      ctx.fillStyle = "#9ca3af"
      ctx.font = "12px monospace"
      ctx.textAlign = "right"
      ctx.fillText(price.toFixed(4), padding - 5, y + 4)
    }

    // Vertical grid lines
    const visibleCandles = Math.min(50, data.length)
    const candleWidth = chartWidth / visibleCandles

    for (let i = 0; i <= 10; i++) {
      const x = padding + (chartWidth / 10) * i
      ctx.beginPath()
      ctx.moveTo(x, padding)
      ctx.lineTo(x, rect.height - padding)
      ctx.stroke()
    }

    // Draw candlesticks
    const recentData = data.slice(-visibleCandles)

    recentData.forEach((candle, index) => {
      const x = padding + index * candleWidth + candleWidth / 2

      // Calculate y positions
      const openY = padding + ((maxPrice - candle.open) / priceRange) * chartHeight
      const closeY = padding + ((maxPrice - candle.close) / priceRange) * chartHeight
      const highY = padding + ((maxPrice - candle.high) / priceRange) * chartHeight
      const lowY = padding + ((maxPrice - candle.low) / priceRange) * chartHeight

      // Determine candle color
      const isGreen = candle.close > candle.open
      const bodyColor = isGreen ? "#10b981" : "#ef4444"
      const wickColor = isGreen ? "#059669" : "#dc2626"

      // Draw wick
      ctx.strokeStyle = wickColor
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(x, highY)
      ctx.lineTo(x, lowY)
      ctx.stroke()

      // Draw body
      const bodyTop = Math.min(openY, closeY)
      const bodyHeight = Math.abs(closeY - openY)
      const bodyWidth = candleWidth * 0.6

      ctx.fillStyle = bodyColor
      ctx.fillRect(x - bodyWidth / 2, bodyTop, bodyWidth, bodyHeight || 1)
    })

    // Draw current price line
    if (data.length > 0) {
      const currentPrice = data[data.length - 1].close
      const currentY = padding + ((maxPrice - currentPrice) / priceRange) * chartHeight

      ctx.strokeStyle = "#3b82f6"
      ctx.lineWidth = 2
      ctx.setLineDash([5, 5])
      ctx.beginPath()
      ctx.moveTo(padding, currentY)
      ctx.lineTo(rect.width - padding, currentY)
      ctx.stroke()
      ctx.setLineDash([])

      // Current price label
      ctx.fillStyle = "#3b82f6"
      ctx.font = "bold 12px monospace"
      ctx.textAlign = "left"
      ctx.fillText(currentPrice.toFixed(4), rect.width - padding + 5, currentY + 4)
    }
  }, [data, pair])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">{pair} - 1 Minute Chart</h3>
        {data.length > 0 && (
          <div className="text-sm text-slate-300">Current: {data[data.length - 1]?.close.toFixed(4)}</div>
        )}
      </div>
      <div className="relative">
        <canvas
          ref={canvasRef}
          className="w-full h-80 bg-slate-900 rounded-lg"
          style={{ width: "100%", height: "320px" }}
        />
      </div>
    </div>
  )
}
