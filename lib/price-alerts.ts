export interface PriceAlert {
  id: string
  pair: string
  targetPrice: number
  condition: "above" | "below"
  createdAt: number
  triggered: boolean
  triggeredAt?: number
  note?: string
}

const ALERTS_STORAGE_KEY = "tradiesnap_price_alerts"

export function savePriceAlert(alert: Omit<PriceAlert, "id" | "createdAt" | "triggered">): PriceAlert {
  const newAlert: PriceAlert = {
    ...alert,
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: Date.now(),
    triggered: false,
  }

  const alerts = getPriceAlerts()
  alerts.push(newAlert)
  localStorage.setItem(ALERTS_STORAGE_KEY, JSON.stringify(alerts))

  return newAlert
}

export function getPriceAlerts(): PriceAlert[] {
  try {
    const data = localStorage.getItem(ALERTS_STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error("Error loading price alerts:", error)
    return []
  }
}

export function getActiveAlerts(): PriceAlert[] {
  return getPriceAlerts().filter((alert) => !alert.triggered)
}

export function triggerAlert(alertId: string): void {
  const alerts = getPriceAlerts()
  const alert = alerts.find((a) => a.id === alertId)

  if (alert) {
    alert.triggered = true
    alert.triggeredAt = Date.now()
    localStorage.setItem(ALERTS_STORAGE_KEY, JSON.stringify(alerts))
  }
}

export function deleteAlert(alertId: string): void {
  const alerts = getPriceAlerts()
  const filtered = alerts.filter((a) => a.id !== alertId)
  localStorage.setItem(ALERTS_STORAGE_KEY, JSON.stringify(filtered))
}

export function clearTriggeredAlerts(): void {
  const alerts = getPriceAlerts()
  const active = alerts.filter((a) => !a.triggered)
  localStorage.setItem(ALERTS_STORAGE_KEY, JSON.stringify(active))
}

export function checkAlerts(currentPrices: Record<string, number>): PriceAlert[] {
  const activeAlerts = getActiveAlerts()
  const triggeredAlerts: PriceAlert[] = []

  activeAlerts.forEach((alert) => {
    const currentPrice = currentPrices[alert.pair]
    if (!currentPrice) return

    const shouldTrigger =
      (alert.condition === "above" && currentPrice >= alert.targetPrice) ||
      (alert.condition === "below" && currentPrice <= alert.targetPrice)

    if (shouldTrigger) {
      triggerAlert(alert.id)
      triggeredAlerts.push(alert)
    }
  })

  return triggeredAlerts
}
