import { Card, CardContent } from "@/components/ui/card"
import { Users, Truck, TrendingUp, AlertTriangle } from "lucide-react"

const stats = [
  {
    title: "Active Users",
    value: "24",
    change: "+2 today",
    icon: Users,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    title: "Vehicles Processed",
    value: "1,234",
    change: "+45 today",
    icon: Truck,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    title: "System Uptime",
    value: "99.8%",
    change: "Last 30 days",
    icon: TrendingUp,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
  {
    title: "Active Alerts",
    value: "3",
    change: "Requires attention",
    icon: AlertTriangle,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
  },
]

export function AdminStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title} className="border-border/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
