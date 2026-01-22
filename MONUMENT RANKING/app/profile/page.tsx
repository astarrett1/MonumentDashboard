"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { ConnectWalletButton } from "@/components/connect-wallet-button"
import { PlayerStatsCard } from "@/components/player-stats-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useApp } from "@/context/app-context"
import { useToast } from "@/hooks/use-toast"
import { Save, Gamepad, MessageSquare, Monitor } from "lucide-react"

export default function ProfilePage() {
  const { 
    playerName, 
    avatarInitials, 
    mrNumber, 
    nextTierThreshold, 
    currentTier, 
    tierColor, 
    rivals,
    linkedIdentities,
    updateLinkedIdentities
  } = useApp()
  const { toast } = useToast()
  
  const [formData, setFormData] = useState({
    steam: linkedIdentities.steam,
    psn: linkedIdentities.psn,
    xbox: linkedIdentities.xbox,
    discord: linkedIdentities.discord,
    startgg: linkedIdentities.startgg,
  })
  const [isSaving, setIsSaving] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    setIsSaving(true)
    setTimeout(() => {
      updateLinkedIdentities(formData)
      toast({
        title: "Profile Updated",
        description: "Your linked identities have been saved successfully.",
      })
      setIsSaving(false)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-heading">Profile</h1>
          <p className="mt-2 text-muted-foreground">Manage your player profile and linked accounts</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Player Stats */}
          <section>
            <h2 className="mb-4 text-xl font-semibold text-heading">Player Overview</h2>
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

          {/* Linked Identities */}
          <section>
            <h2 className="mb-4 text-xl font-semibold text-heading">Linked Identities</h2>
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-heading">Gaming Accounts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="steam" className="flex items-center gap-2 text-foreground">
                    <Monitor className="h-4 w-4 text-muted-foreground" />
                    Steam
                  </Label>
                  <Input
                    id="steam"
                    placeholder="Enter Steam ID"
                    value={formData.steam}
                    onChange={(e) => handleInputChange("steam", e.target.value)}
                    className="border-border bg-secondary text-foreground placeholder:text-muted-foreground"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="psn" className="flex items-center gap-2 text-foreground">
                    <Gamepad className="h-4 w-4 text-muted-foreground" />
                    PlayStation Network
                  </Label>
                  <Input
                    id="psn"
                    placeholder="Enter PSN ID"
                    value={formData.psn}
                    onChange={(e) => handleInputChange("psn", e.target.value)}
                    className="border-border bg-secondary text-foreground placeholder:text-muted-foreground"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="xbox" className="flex items-center gap-2 text-foreground">
                    <Gamepad className="h-4 w-4 text-muted-foreground" />
                    Xbox Live
                  </Label>
                  <Input
                    id="xbox"
                    placeholder="Enter Gamertag"
                    value={formData.xbox}
                    onChange={(e) => handleInputChange("xbox", e.target.value)}
                    className="border-border bg-secondary text-foreground placeholder:text-muted-foreground"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="discord" className="flex items-center gap-2 text-foreground">
                    <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    Discord
                  </Label>
                  <Input
                    id="discord"
                    placeholder="Enter Discord username"
                    value={formData.discord}
                    onChange={(e) => handleInputChange("discord", e.target.value)}
                    className="border-border bg-secondary text-foreground placeholder:text-muted-foreground"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="startgg" className="flex items-center gap-2 text-foreground">
                    <Gamepad className="h-4 w-4 text-muted-foreground" />
                    start.gg
                  </Label>
                  <Input
                    id="startgg"
                    placeholder="Enter start.gg username"
                    value={formData.startgg}
                    onChange={(e) => handleInputChange("startgg", e.target.value)}
                    className="border-border bg-secondary text-foreground placeholder:text-muted-foreground"
                  />
                </div>

                <Button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="w-full gap-2 bg-teal text-[#FAFAF8] hover:bg-teal/90"
                >
                  <Save className="h-4 w-4" />
                  {isSaving ? "Saving..." : "Save Changes"}
                </Button>
              </CardContent>
            </Card>
          </section>
        </div>
      </main>

      <ConnectWalletButton />
    </div>
  )
}
