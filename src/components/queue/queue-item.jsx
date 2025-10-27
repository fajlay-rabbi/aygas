import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronRight, Clock } from "lucide-react"
import { useRouter } from "next/navigation"

export function QueueItem({ item, statusConfig }) {
  const router = useRouter()
  const config = statusConfig[item.status]

  const formatTime = (date) => {
    const now = new Date()
    const diff = Math.floor((now - date) / 1000)
    const mins = Math.floor(diff / 60)
    const secs = diff % 60

    if (mins === 0) return `${secs}s ago`
    if (mins < 60) return `${mins}m ago`
    return `${Math.floor(mins / 60)}h ago`
  }

  return (
    <Card className="border-border/50 hover:border-border transition-colors">
      <CardContent className="p-4">
        <div className="flex items-center justify-between gap-4">
          {/* Left: Vehicle & Driver Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <div className="font-mono text-sm font-bold text-foreground">{item.id}</div>
              <Badge variant="outline" className={`${config.color} border-0 text-xs font-medium`}>
                {config.icon} {config.label}
              </Badge>
              {item.priority === "HIGH" && (
                <Badge className="bg-red-500/20 text-red-700 border-0 text-xs">High Priority</Badge>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">Vehicle</p>
                <p className="font-medium text-foreground">{item.vehicleNumber}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Driver</p>
                <p className="font-medium text-foreground">{item.driverName}</p>
              </div>
            </div>
          </div>

          {/* Middle: Time Info */}
          <div className="flex items-center gap-4 text-sm">
            <div className="text-right">
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Arrived
              </p>
              <p className="font-medium text-foreground">{formatTime(item.arrivalTime)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Est. Time</p>
              <p className="font-medium text-foreground">{item.estimatedTime}</p>
            </div>
          </div>

          {/* Right: Action */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push(`/visit/${item.id}`)}
            className="gap-2 text-primary hover:bg-primary/10"
          >
            View
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
