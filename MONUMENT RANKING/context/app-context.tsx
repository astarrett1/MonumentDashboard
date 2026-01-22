"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export interface Trophy {
  id: number
  type: "gold" | "silver" | "bronze"
  seasonName: string
  rank: number
  snowtraceUrl: string
}

export interface Rival {
  id: string
  name: string
  avatarInitials: string
  mrDifference: number
}

export interface Season {
  id: number
  gameName: string
  league: string
  status: "Open" | "Closed"
  startDate: string
  endDate: string
  mrScore: number
  mrChange: number
  isRegistered: boolean
}

export interface LinkedIdentities {
  steam: string
  psn: string
  xbox: string
  discord: string
  startgg: string
}

interface AppState {
  playerName: string
  avatarInitials: string
  mrNumber: number
  nextTierThreshold: number
  currentTier: string
  tierColor: "gold" | "silver" | "bronze" | "teal"
  trophies: Trophy[]
  rivals: Rival[]
  seasons: Season[]
  linkedIdentities: LinkedIdentities
  isWalletConnected: boolean
  walletAddress: string
}

interface AppContextType extends AppState {
  submitMockMatch: () => { change: number; newMR: number }
  registerForSeason: (seasonId: number) => void
  finalizeSeason: (seasonName: string, rank: number) => void
  connectWallet: () => void
  updateLinkedIdentities: (identities: LinkedIdentities) => void
}

const initialTrophies: Trophy[] = [
  { id: 1, type: "gold", seasonName: "Apex S10 Championship", rank: 1, snowtraceUrl: "https://snowtrace.io" },
  { id: 2, type: "silver", seasonName: "Valorant Act 3 Finals", rank: 2, snowtraceUrl: "https://snowtrace.io" },
  { id: 3, type: "bronze", seasonName: "CS2 Winter Cup", rank: 3, snowtraceUrl: "https://snowtrace.io" },
  { id: 4, type: "gold", seasonName: "LoL Worlds 2024", rank: 1, snowtraceUrl: "https://snowtrace.io" },
  { id: 5, type: "silver", seasonName: "OW2 Spring Invitational", rank: 2, snowtraceUrl: "https://snowtrace.io" },
  { id: 6, type: "bronze", seasonName: "RL Grand Prix", rank: 3, snowtraceUrl: "https://snowtrace.io" },
  { id: 7, type: "gold", seasonName: "Apex Predator League", rank: 1, snowtraceUrl: "https://snowtrace.io" },
  { id: 8, type: "silver", seasonName: "Tactical Ops Masters", rank: 2, snowtraceUrl: "https://snowtrace.io" },
]

const initialRivals: Rival[] = [
  { id: "1", name: "ShadowBlade", avatarInitials: "SB", mrDifference: 150 },
  { id: "2", name: "NightHawk", avatarInitials: "NH", mrDifference: -75 },
  { id: "3", name: "StormRider", avatarInitials: "SR", mrDifference: 25 },
]

const initialSeasons: Season[] = [
  { id: 1, gameName: "Apex Legends S12", league: "Pro League", status: "Open", startDate: "2025-01-01", endDate: "2025-03-31", mrScore: 2450, mrChange: 125, isRegistered: true },
  { id: 2, gameName: "Valorant Act 5", league: "Challenger Series", status: "Open", startDate: "2025-02-01", endDate: "2025-04-30", mrScore: 1890, mrChange: -45, isRegistered: false },
  { id: 3, gameName: "CS2 Major Qualifier", league: "Premier Division", status: "Closed", startDate: "2024-10-01", endDate: "2024-12-31", mrScore: 2100, mrChange: 0, isRegistered: true },
  { id: 4, gameName: "League of Legends S14", league: "Elite Circuit", status: "Open", startDate: "2025-01-15", endDate: "2025-05-15", mrScore: 1750, mrChange: 80, isRegistered: false },
]

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>({
    playerName: "CyberNinja_X",
    avatarInitials: "CN",
    mrNumber: 2450,
    nextTierThreshold: 3000,
    currentTier: "Diamond",
    tierColor: "teal",
    trophies: initialTrophies,
    rivals: initialRivals,
    seasons: initialSeasons,
    linkedIdentities: {
      steam: "",
      psn: "",
      xbox: "",
      discord: "",
      startgg: "",
    },
    isWalletConnected: false,
    walletAddress: "",
  })

  const submitMockMatch = () => {
    const change = Math.random() > 0.5 ? 25 : -15
    const newMR = Math.max(0, state.mrNumber + change)
    setState((prev) => ({ ...prev, mrNumber: newMR }))
    return { change, newMR }
  }

  const registerForSeason = (seasonId: number) => {
    setState((prev) => ({
      ...prev,
      seasons: prev.seasons.map((s) =>
        s.id === seasonId ? { ...s, isRegistered: true } : s
      ),
    }))
  }

  const finalizeSeason = (seasonName: string, rank: number) => {
    const type = rank === 1 ? "gold" : rank === 2 ? "silver" : "bronze"
    const newTrophy: Trophy = {
      id: state.trophies.length + 1,
      type,
      seasonName,
      rank,
      snowtraceUrl: "https://snowtrace.io",
    }
    setState((prev) => ({
      ...prev,
      trophies: [...prev.trophies, newTrophy],
    }))
  }

  const connectWallet = () => {
    setState((prev) => ({
      ...prev,
      isWalletConnected: true,
      walletAddress: "0xmock...1234",
    }))
  }

  const updateLinkedIdentities = (identities: LinkedIdentities) => {
    setState((prev) => ({
      ...prev,
      linkedIdentities: identities,
    }))
  }

  return (
    <AppContext.Provider
      value={{
        ...state,
        submitMockMatch,
        registerForSeason,
        finalizeSeason,
        connectWallet,
        updateLinkedIdentities,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}
