"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { ConnectWalletButton } from "@/components/connect-wallet-button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowUp, ArrowDown, Minus } from "lucide-react"

const playersData = [
  { id: 1, rank: 1, name: "CyberNinja_X", mr: 2850, tier: "Diamond", change: 125 },
  { id: 2, rank: 2, name: "ShadowBlade", mr: 2700, tier: "Diamond", change: 80 },
  { id: 3, rank: 3, name: "StormRider", mr: 2550, tier: "Diamond", change: -45 },
  { id: 4, rank: 4, name: "NightHawk", mr: 2400, tier: "Platinum", change: 200 },
  { id: 5, rank: 5, name: "PhoenixFlare", mr: 2250, tier: "Platinum", change: 0 },
  { id: 6, rank: 6, name: "VoidWalker", mr: 2100, tier: "Platinum", change: -30 },
  { id: 7, rank: 7, name: "ThunderStrike", mr: 1950, tier: "Gold", change: 150 },
  { id: 8, rank: 8, name: "IceQueen", mr: 1800, tier: "Gold", change: 75 },
  { id: 9, rank: 9, name: "BlazeMaster", mr: 1650, tier: "Gold", change: -60 },
  { id: 10, rank: 10, name: "SteelDragon", mr: 1500, tier: "Silver", change: 100 },
]

const tiers = ["All Tiers", "Diamond", "Platinum", "Gold", "Silver", "Bronze"]
const leagues = ["All Leagues", "Apex Legends S12", "Valorant Act 5", "CS2 Major", "LoL S14"]

const tierColorMap: Record<string, string> = {
  Diamond: "bg-teal text-[#FAFAF8]",
  Platinum: "bg-[#4A90A4] text-[#FAFAF8]",
  Gold: "bg-gold text-[#1A1A1A]",
  Silver: "bg-silver text-[#1A1A1A]",
  Bronze: "bg-bronze text-[#FAFAF8]",
}

export default function LeaderboardPage() {
  const [tierFilter, setTierFilter] = useState("All Tiers")
  const [leagueFilter, setLeagueFilter] = useState("All Leagues")

  const filteredPlayers = playersData.filter((player) => {
    if (tierFilter !== "All Tiers" && player.tier !== tierFilter) return false
    return true
  })

  const getChangeIcon = (change: number) => {
    if (change > 0) return <ArrowUp className="h-4 w-4 text-teal" />
    if (change < 0) return <ArrowDown className="h-4 w-4 text-crimson" />
    return <Minus className="h-4 w-4 text-muted-foreground" />
  }

  const getChangeColor = (change: number) => {
    if (change > 0) return "text-teal"
    if (change < 0) return "text-crimson"
    return "text-muted-foreground"
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <h1 className="mb-6 text-3xl font-semibold text-heading">Leaderboards</h1>

        <Card className="border-border bg-card">
          <CardHeader>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-xl font-semibold text-heading">Player Rankings</CardTitle>
              <div className="flex flex-wrap gap-3">
                <Select value={tierFilter} onValueChange={setTierFilter}>
                  <SelectTrigger className="w-[140px] border-border bg-secondary text-foreground">
                    <SelectValue placeholder="Filter by tier" />
                  </SelectTrigger>
                  <SelectContent className="border-border bg-card">
                    {tiers.map((tier) => (
                      <SelectItem key={tier} value={tier} className="text-foreground hover:bg-secondary">
                        {tier}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={leagueFilter} onValueChange={setLeagueFilter}>
                  <SelectTrigger className="w-[180px] border-border bg-secondary text-foreground">
                    <SelectValue placeholder="Filter by league" />
                  </SelectTrigger>
                  <SelectContent className="border-border bg-card">
                    {leagues.map((league) => (
                      <SelectItem key={league} value={league} className="text-foreground hover:bg-secondary">
                        {league}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground">Rank</TableHead>
                    <TableHead className="text-muted-foreground">Player</TableHead>
                    <TableHead className="text-muted-foreground">MR</TableHead>
                    <TableHead className="text-muted-foreground">Tier</TableHead>
                    <TableHead className="text-right text-muted-foreground">Change</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPlayers.map((player) => (
                    <TableRow key={player.id} className="border-border hover:bg-secondary/50">
                      <TableCell className="font-medium text-bronze">#{player.rank}</TableCell>
                      <TableCell className="font-medium text-heading">{player.name}</TableCell>
                      <TableCell className="font-bold text-teal">{player.mr.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={`${tierColorMap[player.tier]} border-0`}>
                          {player.tier}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className={`flex items-center justify-end gap-1 ${getChangeColor(player.change)}`}>
                          {getChangeIcon(player.change)}
                          <span className="font-medium">
                            {player.change > 0 ? `+${player.change}` : player.change}
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>

      <ConnectWalletButton />
    </div>
  )
}
