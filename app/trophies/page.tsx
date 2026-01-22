"use client"

import { Navbar } from "@/components/navbar"
import { ConnectWalletButton } from "@/components/connect-wallet-button"
import { TrophyCard } from "@/components/trophy-card"
import { useApp } from "@/context/app-context"

export default function TrophiesPage() {
  const { trophies } = useApp()

  const goldCount = trophies.filter(t => t.type === "gold").length
  const silverCount = trophies.filter(t => t.type === "silver").length
  const bronzeCount = trophies.filter(t => t.type === "bronze").length

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-heading">Trophy Gallery</h1>
          <p className="mt-2 text-muted-foreground">Your collection of achievements and accolades</p>
          
          {/* Trophy Summary */}
          <div className="mt-4 flex gap-6">
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded-full bg-gold" />
              <span className="text-sm text-foreground">{goldCount} Gold</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded-full bg-silver" />
              <span className="text-sm text-foreground">{silverCount} Silver</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded-full bg-bronze" />
              <span className="text-sm text-foreground">{bronzeCount} Bronze</span>
            </div>
          </div>
        </div>

        {trophies.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-card p-12 text-center">
            <p className="text-lg text-muted-foreground">No trophies yet</p>
            <p className="mt-2 text-sm text-muted-foreground">Complete seasons to earn trophies</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {trophies.map((trophy) => (
              <TrophyCard
                key={trophy.id}
                type={trophy.type}
                seasonName={trophy.seasonName}
                rank={trophy.rank}
                snowtraceUrl={trophy.snowtraceUrl}
              />
            ))}
          </div>
        )}
      </main>

      <ConnectWalletButton />
    </div>
  )
}
