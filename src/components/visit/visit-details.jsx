import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function VisitDetails({ visit }) {
  return (
    <div className="space-y-4">
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base">Visit Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Visit ID</p>
            <p className="font-mono text-sm font-bold text-foreground">{visit.id}</p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Status</p>
            <Badge className="bg-orange-500/20 text-orange-700 border-0">{visit.status}</Badge>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Vehicle Number</p>
            <p className="text-sm font-medium text-foreground">{visit.vehicleNumber}</p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Driver Name</p>
            <p className="text-sm font-medium text-foreground">{visit.driverName}</p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Company</p>
            <p className="text-sm font-medium text-foreground">{visit.companyName}</p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Weight</p>
            <p className="text-sm font-medium text-foreground">{visit.weight} kg</p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Destination</p>
            <p className="text-sm font-medium text-foreground">{visit.destination}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
