import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { VisitTimeline } from "@/components/visit/visit-timeline"
import { VisitDetails } from "@/components/visit/visit-details"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

const MILESTONES = [
  { id: 1, name: "Vehicle Intake", status: "COMPLETED", timestamp: new Date(Date.now() - 30 * 60000) },
  { id: 2, name: "QR Scanning", status: "COMPLETED", timestamp: new Date(Date.now() - 20 * 60000) },
  { id: 3, name: "Loading", status: "IN_PROGRESS", timestamp: new Date(Date.now() - 10 * 60000) },
  { id: 4, name: "Document Issuance", status: "PENDING", timestamp: null },
  { id: 5, name: "Exit Gate", status: "PENDING", timestamp: null },
]

export default function VisitPage() {
  const params = useParams()
  const router = useRouter()
  const [visitData, setVisitData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load visit data from localStorage
    const data = localStorage.getItem(`visit_${params.id}`)
    if (data) {
      setVisitData(JSON.parse(data))
    } else {
      // Mock data if not found
      setVisitData({
        id: params.id,
        vehicleNumber: "DH-01-AB-1234",
        driverName: "Ahmed Khan",
        companyName: "ABC Logistics",
        weight: "5000",
        destination: "Warehouse A",
        status: "LOADING",
      })
    }
    setLoading(false)
  }, [params.id])

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading visit details...</p>
        </div>
      </div>
    )
  }

  return (
    <ProtectedRoute>
      <div className="flex-1 flex flex-col">
        <div className="border-b border-border bg-card">
          <div className="p-6">
            <Button
              variant="ghost"
              onClick={() => router.push("/queue")}
              className="gap-2 text-muted-foreground hover:text-foreground mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Queue
            </Button>
            <h2 className="text-3xl font-bold text-foreground">Visit Details</h2>
            <p className="text-sm text-muted-foreground mt-1">Vehicle ID: {visitData?.id}</p>
          </div>
        </div>

        <main className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Timeline */}
            <div className="lg:col-span-2">
              <VisitTimeline milestones={MILESTONES} />
            </div>

            {/* Details */}
            <div>
              <VisitDetails visit={visitData} />
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
