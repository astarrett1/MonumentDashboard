"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { PlayerStatsCard } from "@/components/player-stats-card"
import { SeasonCard } from "@/components/season-card"
import { TrophyCard } from "@/components/trophy-card"
import { RivalsSidebar } from "@/components/rivals-sidebar"
import { ConnectWalletButton } from "@/components/connect-wallet-button"
import { Button } from "@/components/ui/button"
import { useApp } from "@/context/app-context"
import { useToast } from "@/hooks/use-toast"
import { Gamepad2 } from "lucide-react"

export default function DashboardPage() {
  const { 
    playerName, 
    avatarInitials, 
    mrNumber, 
    nextTierThreshold, 
    currentTier, 
    tierColor, 
    rivals, 
    seasons, 
    trophies,
    submitMockMatch 
  } = useApp()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmitMockMatch = () => {
    setIsSubmitting(true)
    setTimeout(() => {
      const { change, newMR } = submitMockMatch()
      toast({
        title: change > 0 ? "Match Won!" : "Match Lost",
        description: `MR ${change > 0 ? "+" : ""}${change}. New MR: ${newMR}`,
        variant: change > 0 ? "default" : "destructive",
      })
      setIsSubmitting(false)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          {/* Main Content */}
          <div className="space-y-8">
            {/* Player Stats */}
            <section>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-heading">Player Overview</h2>
                <Button 
                  onClick={handleSubmitMockMatch}
                  disabled={isSubmitting}
                  className="gap-2 bg-teal text-[#FAFAF8] hover:bg-teal/90"
                >
                  <Gamepad2 className="h-4 w-4" />
                  {isSubmitting ? "Submitting..." : "Submit Mock Match"}
                </Button>
              </div>
              <PlayerStatsCard
                playerName={playerName}
                avatarInitials={avatarInitials}
                mrNumber={mrNumber}
                nextTierThreshold={nextTierThreshold}
                currentTier={currentTier}
                tierColor={tierColor}
                rivalCount={rivals.length}
              />
            </section>

            {/* Seasons Grid */}
            <section>
              <h2 className="mb-4 text-2xl font-semibold text-heading">Leagues & Seasons</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {seasons.slice(0, 4).map((season) => (
                  <SeasonCard
                    key={season.id}
                    gameName={season.gameName}
                    status={season.status}
                    mrScore={season.mrScore}
                    mrChange={season.mrChange}
                    onViewLeaderboard={() => window.location.href = "/leaderboards"}
                  />
                ))}
              </div>
            </section>

            {/* Trophy Gallery */}
            <section>
              <h2 className="mb-4 text-2xl font-semibold text-heading">Trophy Gallery</h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {trophies.slice(0, 8).map((trophy) => (
                  <TrophyCard
                    key={trophy.id}
                    type={trophy.type}
                    seasonName={trophy.seasonName}
                    rank={trophy.rank}
                    snowtraceUrl={trophy.snowtraceUrl}
                  />
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <RivalsSidebar rivals={rivals} />
          </aside>
        </div>
      </main>

      <ConnectWalletButton />
    </div>
  )
}
