"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { ConnectWalletButton } from "@/components/connect-wallet-button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useApp } from "@/context/app-context"
import { useToast } from "@/hooks/use-toast"
import { Calendar, Trophy, CheckCircle } from "lucide-react"

export default function SeasonsPage() {
  const { seasons, registerForSeason, finalizeSeason } = useApp()
  const { toast } = useToast()
  const [finalizingId, setFinalizingId] = useState<number | null>(null)

  const handleRegister = (seasonId: number, seasonName: string) => {
    registerForSeason(seasonId)
    toast({
      title: "Registration Successful!",
      description: `You are now registered for ${seasonName}`,
    })
  }

  const handleFinalizeSeason = (seasonId: number, seasonName: string) => {
    setFinalizingId(seasonId)
    setTimeout(() => {
      const randomRank = Math.floor(Math.random() * 3) + 1
      finalizeSeason(seasonName, randomRank)
      toast({
        title: "Season Finalized!",
        description: `Congratulations! You finished rank #${randomRank} in ${seasonName}. Trophy added to your collection!`,
      })
      setFinalizingId(null)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-heading">Seasons</h1>
          <p className="mt-2 text-muted-foreground">Browse and register for competitive seasons</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {seasons.map((season) => (
            <Card key={season.id} className="border-border bg-card">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg font-semibold text-heading">{season.gameName}</CardTitle>
                  <Badge 
                    variant="secondary" 
                    className={season.status === "Open" ? "bg-teal text-[#FAFAF8]" : "bg-secondary text-muted-foreground"}
                  >
                    {season.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{season.league}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(season.startDate).toLocaleDateString()} - {new Date(season.endDate).toLocaleDateString()}</span>
                </div>

                <div className="rounded-lg bg-secondary p-3">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">Monument Rating</p>
                  <p className="text-2xl font-bold text-foreground">{season.mrScore.toLocaleString()}</p>
                </div>

                <div className="flex gap-2">
                  {season.status === "Open" && !season.isRegistered && (
                    <Button
                      onClick={() => handleRegister(season.id, season.gameName)}
                      className="flex-1 bg-teal text-[#FAFAF8] hover:bg-teal/90"
                    >
                      Register
                    </Button>
                  )}
                  
                  {season.isRegistered && season.status === "Open" && (
                    <div className="flex flex-1 items-center justify-center gap-2 rounded-md bg-secondary px-4 py-2 text-sm text-teal">
                      <CheckCircle className="h-4 w-4" />
                      Registered
                    </div>
                  )}

                  {season.status === "Closed" && season.isRegistered && (
                    <Button
                      onClick={() => handleFinalizeSeason(season.id, season.gameName)}
                      disabled={finalizingId === season.id}
                      className="flex-1 gap-2 bg-bronze text-[#FAFAF8] hover:bg-bronze/90"
                    >
                      <Trophy className="h-4 w-4" />
                      {finalizingId === season.id ? "Finalizing..." : "Finalize Season"}
                    </Button>
                  )}

                  {season.status === "Closed" && !season.isRegistered && (
                    <div className="flex flex-1 items-center justify-center rounded-md bg-secondary px-4 py-2 text-sm text-muted-foreground">
                      Season Ended
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      <ConnectWalletButton />
    </div>
  )
}
