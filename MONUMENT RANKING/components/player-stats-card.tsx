import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Users, Trophy, TrendingUp } from "lucide-react"

interface PlayerStatsCardProps {
  playerName: string
  avatarInitials: string
  mrNumber: number
  nextTierThreshold: number
  currentTier: string
  tierColor: "gold" | "silver" | "bronze" | "teal"
  rivalCount: number
}

const tierColorMap = {
  gold: "bg-gold text-[#1A1A1A]",
  silver: "bg-silver text-[#1A1A1A]",
  bronze: "bg-bronze text-[#FAFAF8]",
  teal: "bg-teal text-[#FAFAF8]",
}

export function PlayerStatsCard({
  playerName,
  avatarInitials,
  mrNumber,
  nextTierThreshold,
  currentTier,
  tierColor,
  rivalCount,
}: PlayerStatsCardProps) {
  const progress = (mrNumber / nextTierThreshold) * 100

  return (
    <Card className="border-border bg-card">
      <CardContent className="p-6">
        {/* Player Header with Avatar */}
        <div className="mb-6 flex items-center gap-4">
          <Avatar className="h-16 w-16 border-2 border-bronze">
            <AvatarFallback className="bg-secondary text-heading text-xl font-bold">
              {avatarInitials}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="text-2xl font-semibold text-heading">{playerName}</h3>
            <span className={`mt-1 inline-block rounded-full px-3 py-1 text-sm font-bold ${tierColorMap[tierColor]}`}>
              {currentTier}
            </span>
          </div>
        </div>

        {/* MR Number */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Monument Rating (MR)</span>
            <span className="text-3xl font-bold text-teal">{mrNumber.toLocaleString()}</span>
          </div>
          <div className="space-y-1">
            <Progress value={progress} className="h-3 bg-secondary [&>div]:bg-teal" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{mrNumber.toLocaleString()} MR</span>
              <span>Next tier: {nextTierThreshold.toLocaleString()} MR</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          {/* Current Tier Badge */}
          <div className="rounded-lg bg-secondary p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Trophy className="h-4 w-4" />
              <span className="text-xs uppercase tracking-wide">Current Tier</span>
            </div>
            <div className="mt-2">
              <span className={`inline-block rounded-full px-3 py-1 text-sm font-bold ${tierColorMap[tierColor]}`}>
                {currentTier}
              </span>
            </div>
          </div>

          {/* Rival Count */}
          <div className="rounded-lg bg-secondary p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="h-4 w-4" />
              <span className="text-xs uppercase tracking-wide">Rivals</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-2xl font-bold text-bronze">{rivalCount}</span>
              <TrendingUp className="h-4 w-4 text-teal" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
