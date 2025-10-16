export interface UserSettings {
  // Display preferences
  theme: "dark" | "light"
  compactMode: boolean
  showPriceTicker: boolean

  // Notifications
  enableNotifications: boolean
  enableSoundAlerts: boolean
  enablePriceAlerts: boolean
  enableSignalAlerts: boolean

  // Trading preferences
  defaultTimeframe: string
  defaultRiskPercentage: number
  autoRefreshSignals: boolean
  refreshInterval: number // in seconds

  // Watchlist
  watchlist: string[]

  // Advanced
  showAdvancedMetrics: boolean
  confirmBeforeDelete: boolean
}

const SETTINGS_KEY = "tradiesnap_user_settings"

const defaultSettings: UserSettings = {
  theme: "dark",
  compactMode: false,
  showPriceTicker: true,
  enableNotifications: true,
  enableSoundAlerts: false,
  enablePriceAlerts: true,
  enableSignalAlerts: true,
  defaultTimeframe: "1M",
  defaultRiskPercentage: 2,
  autoRefreshSignals: false,
  refreshInterval: 60,
  watchlist: [],
  showAdvancedMetrics: false,
  confirmBeforeDelete: true,
}

export function getUserSettings(): UserSettings {
  try {
    const data = localStorage.getItem(SETTINGS_KEY)
    if (data) {
      const parsed = JSON.parse(data)
      return { ...defaultSettings, ...parsed }
    }
    return defaultSettings
  } catch (error) {
    console.error("Error loading user settings:", error)
    return defaultSettings
  }
}

export function saveUserSettings(settings: Partial<UserSettings>): void {
  try {
    const current = getUserSettings()
    const updated = { ...current, ...settings }
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated))
  } catch (error) {
    console.error("Error saving user settings:", error)
  }
}

export function resetUserSettings(): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(defaultSettings))
}

export function addToWatchlist(pair: string): void {
  const settings = getUserSettings()
  if (!settings.watchlist.includes(pair)) {
    settings.watchlist.push(pair)
    saveUserSettings({ watchlist: settings.watchlist })
  }
}

export function removeFromWatchlist(pair: string): void {
  const settings = getUserSettings()
  settings.watchlist = settings.watchlist.filter((p) => p !== pair)
  saveUserSettings({ watchlist: settings.watchlist })
}

export function isInWatchlist(pair: string): boolean {
  const settings = getUserSettings()
  return settings.watchlist.includes(pair)
}
