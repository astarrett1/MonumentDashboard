"use client"

import React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CheckCircle, Loader2, Trophy, Swords, Flag } from "lucide-react"

const players = [
  { id: "1", name: "CyberNinja_X" },
  { id: "2", name: "ShadowBlade" },
  { id: "3", name: "NightHawk" },
  { id: "4", name: "StormRider" },
  { id: "5", name: "PhoenixFlare" },
  { id: "6", name: "VoidWalker" },
]

export default function AdminPage() {
  const [leagueForm, setLeagueForm] = useState({
    gameName: "",
    startDate: "",
    endDate: "",
  })

  const [matchForm, setMatchForm] = useState({
    playerA: "",
    playerB: "",
    winner: "",
    scoreA: "",
    scoreB: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")

  const handleLeagueSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSuccessMessage(`League "${leagueForm.gameName}" created successfully!`)
    setLeagueForm({ gameName: "", startDate: "", endDate: "" })
    setTimeout(() => setSuccessMessage(""), 3000)
  }

  const handleMatchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const winnerName = players.find((p) => p.id === matchForm.winner)?.name
    setSuccessMessage(`Match recorded: ${winnerName} wins!`)
    setMatchForm({ playerA: "", playerB: "", winner: "", scoreA: "", scoreB: "" })
    setTimeout(() => setSuccessMessage(""), 3000)
  }

  const handleFinalizeBatch = async () => {
    setIsSubmitting(true)
    // Simulate batch processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    setSuccessMessage("Batch finalized successfully! All matches processed and rankings updated.")
    setTimeout(() => setSuccessMessage(""), 4000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <h1 className="mb-6 text-3xl font-semibold text-heading">Admin Panel</h1>

        {successMessage && (
          <div className="mb-6 flex items-center gap-2 rounded-lg border border-teal bg-teal/10 p-4 text-teal">
            <CheckCircle className="h-5 w-5" />
            <span className="font-medium">{successMessage}</span>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Create League/Season Form */}
          <Card className="border-border bg-card">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-bronze" />
                <CardTitle className="text-xl font-semibold text-heading">Create League/Season</CardTitle>
              </div>
              <CardDescription className="text-muted-foreground">
                Set up a new competitive league or season
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLeagueSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="gameName" className="text-foreground">Game Name</Label>
                  <Input
                    id="gameName"
                    placeholder="e.g., Apex Legends Season 13"
                    value={leagueForm.gameName}
                    onChange={(e) => setLeagueForm({ ...leagueForm, gameName: e.target.value })}
                    className="border-border bg-secondary text-foreground placeholder:text-muted-foreground"
                    required
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="startDate" className="text-foreground">Start Date</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={leagueForm.startDate}
                      onChange={(e) => setLeagueForm({ ...leagueForm, startDate: e.target.value })}
                      className="border-border bg-secondary text-foreground"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate" className="text-foreground">End Date</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={leagueForm.endDate}
                      onChange={(e) => setLeagueForm({ ...leagueForm, endDate: e.target.value })}
                      className="border-border bg-secondary text-foreground"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-teal text-[#FAFAF8] hover:bg-teal/90"
                >
                  Create League
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Submit Match Form */}
          <Card className="border-border bg-card">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Swords className="h-5 w-5 text-bronze" />
                <CardTitle className="text-xl font-semibold text-heading">Submit Match Result</CardTitle>
              </div>
              <CardDescription className="text-muted-foreground">
                Record match results between players
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleMatchSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-foreground">Player A</Label>
                    <Select
                      value={matchForm.playerA}
                      onValueChange={(value) => setMatchForm({ ...matchForm, playerA: value })}
                    >
                      <SelectTrigger className="border-border bg-secondary text-foreground">
                        <SelectValue placeholder="Select player" />
                      </SelectTrigger>
                      <SelectContent className="border-border bg-card">
                        {players.map((player) => (
                          <SelectItem
                            key={player.id}
                            value={player.id}
                            className="text-foreground hover:bg-secondary"
                          >
                            {player.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Player B</Label>
                    <Select
                      value={matchForm.playerB}
                      onValueChange={(value) => setMatchForm({ ...matchForm, playerB: value })}
                    >
                      <SelectTrigger className="border-border bg-secondary text-foreground">
                        <SelectValue placeholder="Select player" />
                      </SelectTrigger>
                      <SelectContent className="border-border bg-card">
                        {players.filter((p) => p.id !== matchForm.playerA).map((player) => (
                          <SelectItem
                            key={player.id}
                            value={player.id}
                            className="text-foreground hover:bg-secondary"
                          >
                            {player.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="scoreA" className="text-foreground">Score A</Label>
                    <Input
                      id="scoreA"
                      type="number"
                      min="0"
                      placeholder="0"
                      value={matchForm.scoreA}
                      onChange={(e) => setMatchForm({ ...matchForm, scoreA: e.target.value })}
                      className="border-border bg-secondary text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="scoreB" className="text-foreground">Score B</Label>
                    <Input
                      id="scoreB"
                      type="number"
                      min="0"
                      placeholder="0"
                      value={matchForm.scoreB}
                      onChange={(e) => setMatchForm({ ...matchForm, scoreB: e.target.value })}
                      className="border-border bg-secondary text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Winner</Label>
                    <Select
                      value={matchForm.winner}
                      onValueChange={(value) => setMatchForm({ ...matchForm, winner: value })}
                    >
                      <SelectTrigger className="border-border bg-secondary text-foreground">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent className="border-border bg-card">
                        {matchForm.playerA && (
                          <SelectItem
                            value={matchForm.playerA}
                            className="text-foreground hover:bg-secondary"
                          >
                            {players.find((p) => p.id === matchForm.playerA)?.name}
                          </SelectItem>
                        )}
                        {matchForm.playerB && (
                          <SelectItem
                            value={matchForm.playerB}
                            className="text-foreground hover:bg-secondary"
                          >
                            {players.find((p) => p.id === matchForm.playerB)?.name}
                          </SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-teal text-[#FAFAF8] hover:bg-teal/90"
                  disabled={!matchForm.playerA || !matchForm.playerB || !matchForm.winner}
                >
                  Submit Match
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Finalize Batch */}
        <Card className="mt-6 border-border bg-card">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Flag className="h-5 w-5 text-bronze" />
              <CardTitle className="text-xl font-semibold text-heading">Finalize Batch</CardTitle>
            </div>
            <CardDescription className="text-muted-foreground">
              Process all pending matches and update player rankings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-muted-foreground">
                <p>This will process all pending matches, calculate MR changes, and update the leaderboard.</p>
                <p className="mt-1 text-bronze">3 matches pending finalization</p>
              </div>
              <Button
                onClick={handleFinalizeBatch}
                disabled={isSubmitting}
                className="bg-bronze text-[#FAFAF8] hover:bg-bronze/90"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Finalize All Matches"
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
