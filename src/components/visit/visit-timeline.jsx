import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, AlertCircle } from "lucide-react"

export function VisitTimeline({ milestones }) {
  const getStatusIcon = (status) => {
    switch (status) {
      case "COMPLETED":
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case "IN_PROGRESS":
        return <Clock className="w-5 h-5 text-orange-600 animate-spin" />
      case "PENDING":
        return <AlertCircle className="w-5 h-5 text-gray-400" />
      default:
        return null
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-500/10 text-green-700 border-green-500/20"
      case "IN_PROGRESS":
        return "bg-orange-500/10 text-orange-700 border-orange-500/20"
      case "PENDING":
        return "bg-gray-500/10 text-gray-700 border-gray-500/20"
      default:
        return ""
    }
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>Visit Milestones</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {milestones.map((milestone, index) => (
            <div key={milestone.id} className="flex gap-4">
              {/* Timeline Line */}
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center">{getStatusIcon(milestone.status)}</div>
                {index < milestones.length - 1 && (
                  <div
                    className={`w-1 h-12 mt-2 ${milestone.status === "COMPLETED" ? "bg-green-600" : "bg-gray-400"}`}
                  ></div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-4">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-foreground">{milestone.name}</h4>
                  <Badge className={`text-xs border ${getStatusColor(milestone.status)}`}>{milestone.status}</Badge>
                </div>
                {milestone.timestamp && (
                  <p className="text-xs text-muted-foreground">{milestone.timestamp.toLocaleString()}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
