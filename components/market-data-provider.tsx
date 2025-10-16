"use client"

import type React from "react"

import { createContext, useContext, useState } from "react"

interface MarketData {
  timestamp: number
  open: number
  high: number
  low: number
  close: number
  volume: number
}

interface MarketDataContextType {
  data: MarketData[]
  isConnected: boolean
  lastUpdate: Date | null
  fetchData: (symbol: string) => Promise<void>
}

const MarketDataContext = createContext<MarketDataContextType | undefined>(undefined)

export function useMarketData() {
  const context = useContext(MarketDataContext)
  if (!context) {
    throw new Error("useMarketData must be used within a MarketDataProvider")
  }
  return context
}

interface MarketDataProviderProps {
  children: React.ReactNode
}

export default function MarketDataProvider({ children }: MarketDataProviderProps) {
  const [data, setData] = useState<MarketData[]>([])
  const [isConnected, setIsConnected] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)

  const fetchData = async (symbol: string) => {
    try {
      // Implementation would go here
      setIsConnected(true)
      setLastUpdate(new Date())
    } catch (error) {
      setIsConnected(false)
    }
  }

  return (
    <MarketDataContext.Provider value={{ data, isConnected, lastUpdate, fetchData }}>
      {children}
    </MarketDataContext.Provider>
  )
}
