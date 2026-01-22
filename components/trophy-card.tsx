import { Card, CardContent } from "@/components/ui/card"
import { Trophy } from "lucide-react"

interface TrophyCardProps {
  type: "gold" | "silver" | "bronze"
  seasonName: string
  rank: number
  snowtraceUrl?: string
}

const trophyColors = {
  gold: "text-gold",
  silver: "text-silver",
  bronze: "text-bronze",
}

const trophyBgColors = {
  gold: "bg-gold/10",
  silver: "bg-silver/10",
  bronze: "bg-bronze/10",
}

export function TrophyCard({ type, seasonName, rank, snowtraceUrl }: TrophyCardProps) {
  return (
    <Card className="border-border bg-card transition-all hover:border-teal/50">
      <CardContent className="flex flex-col items-center p-6 text-center">
        <div className={`mb-3 rounded-full p-3 ${trophyBgColors[type]}`}>
          <Trophy className={`h-8 w-8 ${trophyColors[type]}`} />
        </div>
        <h3 className="text-sm font-medium text-heading">{seasonName}</h3>
        <p className="mt-1 text-2xl font-bold text-muted-foreground">#{rank}</p>
        {snowtraceUrl && (
          <a
            href={snowtraceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 text-xs text-teal transition-colors hover:text-teal/80 hover:underline"
          >
            View on Snowtrace
          </a>
        )}
      </CardContent>
    </Card>
  )
}
