"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { TrendingUp, TrendingDown } from "lucide-react"

interface PriceData {
  pair: string
  price: number
  change: number
  changePercent: number
}

export default function PriceTicker({ pairs }: { pairs: string[] }) {
  const [prices, setPrices] = useState<PriceData[]>([])

  useEffect(() => {
    // Generate initial mock prices
    const initialPrices = pairs.slice(0, 8).map((pair) => ({
      pair,
      price: 1.1 + Math.random() * 0.5,
      change: (Math.random() - 0.5) * 0.01,
      changePercent: (Math.random() - 0.5) * 2,
    }))
    setPrices(initialPrices)

    // Update prices every 3 seconds
    const interval = setInterval(() => {
      setPrices((prev) =>
        prev.map((p) => {
          const priceChange = (Math.random() - 0.5) * 0.005
          const newPrice = p.price + priceChange
          const change = newPrice - p.price
          const changePercent = (change / p.price) * 100

          return {
            ...p,
            price: newPrice,
            change,
            changePercent,
          }
        }),
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [pairs])

  return (
    <div className="bg-[#1e222d] border-b border-[#2a2e39] overflow-hidden">
      <div className="flex items-center gap-6 px-4 py-2 overflow-x-auto scrollbar-thin">
        {prices.map((data, index) => (
          <motion.div
            key={data.pair}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-2 min-w-fit"
          >
            <span className="text-sm text-[#787b86] font-medium">{data.pair}</span>
            <span className="text-sm text-white font-mono">{data.price.toFixed(4)}</span>
            <div
              className={`flex items-center gap-1 text-xs ${data.change >= 0 ? "text-[#26a69a]" : "text-[#ef5350]"}`}
            >
              {data.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              <span>
                {data.changePercent >= 0 ? "+" : ""}
                {data.changePercent.toFixed(2)}%
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
