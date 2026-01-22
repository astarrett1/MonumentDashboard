'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowUp, ArrowDown, Minus } from "lucide-react"

interface SeasonCardProps {
  gameName: string
  status: "Open" | "Closed"
  mrScore: number
  mrChange: number
  onViewLeaderboard?: () => void
}

export function SeasonCard({ gameName, status, mrScore, mrChange, onViewLeaderboard }: SeasonCardProps) {
  const getChangeIcon = () => {
    if (mrChange > 0) return <ArrowUp className="h-4 w-4 text-teal" />
    if (mrChange < 0) return <ArrowDown className="h-4 w-4 text-crimson" />
    return <Minus className="h-4 w-4 text-muted-foreground" />
  }

  const getChangeColor = () => {
    if (mrChange > 0) return "text-teal"
    if (mrChange < 0) return "text-crimson"
    return "text-muted-foreground"
  }

  return (
    <Card className="border-border bg-card transition-all hover:border-teal/50">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg font-semibold text-heading">{gameName}</CardTitle>
          <Badge
            variant={status === "Open" ? "default" : "secondary"}
            className={status === "Open" ? "bg-teal text-foreground hover:bg-teal/80" : "bg-secondary text-muted-foreground"}
          >
            {status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Monument Rating</p>
            <p className="text-2xl font-bold text-foreground">{mrScore.toLocaleString()}</p>
          </div>
          <div className="flex items-center gap-1">
            {getChangeIcon()}
            <span className={`text-sm font-medium ${getChangeColor()}`}>
              {mrChange > 0 ? "+" : ""}{mrChange}
            </span>
          </div>
        </div>
        <Button
          variant="outline"
          className="w-full border-bronze text-bronze hover:bg-bronze hover:text-foreground bg-transparent"
          onClick={onViewLeaderboard}
        >
          View Leaderboard
        </Button>
      </CardContent>
    </Card>
  )
}
