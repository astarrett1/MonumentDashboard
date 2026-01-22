"use client"

import { Button } from "@/components/ui/button"
import { Wallet, Check } from "lucide-react"
import { useApp } from "@/context/app-context"

export function ConnectWalletButton() {
  const { isWalletConnected, walletAddress, connectWallet } = useApp()

  if (isWalletConnected) {
    return (
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-lg bg-secondary px-4 py-3 text-sm text-foreground shadow-lg">
        <Check className="h-4 w-4 text-teal" />
        <span>Connected: {walletAddress}</span>
      </div>
    )
  }

  return (
    <Button
      onClick={connectWallet}
      className="fixed bottom-6 right-6 z-50 gap-2 bg-teal px-6 py-6 text-[#FAFAF8] shadow-lg transition-all hover:bg-teal/90 hover:shadow-xl"
    >
      <Wallet className="h-5 w-5" />
      <span className="font-medium">Connect Wallet</span>
    </Button>
  )
}
