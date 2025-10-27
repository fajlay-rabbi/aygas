import { useState } from "react"
import { useAuth } from "@/app/context/auth-context"
import { useRouter } from "next/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { QueueDashboard } from "@/components/queue/queue-dashboard"
import { QueueStats } from "@/components/queue/queue-stats"
import { RefreshCw, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function QueuePage() {
  const { user } = useAuth()
  const router = useRouter()
  const [lastUpdated, setLastUpdated] = useState(new Date())
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    setLastUpdated(new Date())
    setTimeout(() => setIsRefreshing(false), 500)
  }

  return (
    <ProtectedRoute>
      <div className="flex-1 flex flex-col">
        <div className="border-b border-border bg-card">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-3xl font-bold text-foreground">Queue Management</h2>
                <p className="text-sm text-muted-foreground mt-1">Last updated: {lastUpdated.toLocaleTimeString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  variant="outline"
                  className="gap-2 bg-transparent"
                >
                  <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
                  Refresh
                </Button>
                {["ADMIN", "GATE", "OPS"].includes(user?.role) && (
                  <Button
                    onClick={() => router.push("/intake")}
                    className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <Plus className="w-4 h-4" />
                    New Intake
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        <main className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
            <QueueStats />
          </div>

          <QueueDashboard />
        </main>
      </div>
    </ProtectedRoute>
  )
}
