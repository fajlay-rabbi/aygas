import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Download } from "lucide-react"

const chartData = [
  { date: "Mon", vehicles: 45, completed: 42, pending: 3 },
  { date: "Tue", vehicles: 52, completed: 50, pending: 2 },
  { date: "Wed", vehicles: 48, completed: 46, pending: 2 },
  { date: "Thu", vehicles: 61, completed: 58, pending: 3 },
  { date: "Fri", vehicles: 55, completed: 53, pending: 2 },
  { date: "Sat", vehicles: 38, completed: 36, pending: 2 },
  { date: "Sun", vehicles: 42, completed: 40, pending: 2 },
]

export function ReportsPanel() {
  return (
    <div className="space-y-6">
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Weekly Performance</CardTitle>
            <Button variant="outline" className="gap-2 border-border text-foreground hover:bg-secondary bg-transparent">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="date" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: `1px solid var(--color-border)`,
                  borderRadius: "0.5rem",
                }}
              />
              <Legend />
              <Bar dataKey="vehicles" fill="var(--color-primary)" />
              <Bar dataKey="completed" fill="var(--color-chart-1)" />
              <Bar dataKey="pending" fill="var(--color-chart-2)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Avg. Processing Time</p>
            <p className="text-3xl font-bold text-foreground">24 mins</p>
            <p className="text-xs text-green-600 mt-2">↓ 5% from last week</p>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Completion Rate</p>
            <p className="text-3xl font-bold text-foreground">98.2%</p>
            <p className="text-xs text-green-600 mt-2">↑ 2% from last week</p>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Total Vehicles</p>
            <p className="text-3xl font-bold text-foreground">341</p>
            <p className="text-xs text-green-600 mt-2">↑ 12% from last week</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
