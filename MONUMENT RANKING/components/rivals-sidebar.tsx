import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ArrowUp, ArrowDown } from "lucide-react"

interface Rival {
  id: string
  name: string
  avatarInitials: string
  mrDifference: number
}

interface RivalsSidebarProps {
  rivals: Rival[]
}

export function RivalsSidebar({ rivals }: RivalsSidebarProps) {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-heading">Your Rivals</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {rivals.map((rival) => (
          <div
            key={rival.id}
            className="flex items-center justify-between rounded-lg bg-secondary p-3 transition-colors hover:bg-secondary/80"
          >
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border-2 border-bronze">
                <AvatarFallback className="bg-background text-foreground">
                  {rival.avatarInitials}
                </AvatarFallback>
              </Avatar>
              <span className="font-medium text-foreground">{rival.name}</span>
            </div>
            <div className="flex items-center gap-1">
              {rival.mrDifference > 0 ? (
                <>
                  <ArrowUp className="h-4 w-4 text-teal" />
                  <span className="text-sm font-medium text-teal">+{rival.mrDifference}</span>
                </>
              ) : (
                <>
                  <ArrowDown className="h-4 w-4 text-crimson" />
                  <span className="text-sm font-medium text-crimson">{rival.mrDifference}</span>
                </>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
