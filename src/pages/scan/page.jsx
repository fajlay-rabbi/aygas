import {useEffect, useState} from "react"
import {useParams, useRouter} from "next/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { QRScanner } from "@/components/scan/qr-scanner"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import {VisitTimeline} from "@/components/visit/visit-timeline";
import {VisitDetails} from "@/components/visit/visit-details";

export default function ScanPage() {
  const params = useParams()

  const router = useRouter()
  const [scans, setScans] = useState([])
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

  const handleScan = (data) => {
    const newScan = {
      id: Math.random().toString(36).substr(2, 9),
      data,
      timestamp: new Date(),
      status: "SUCCESS",
    }
    setScans((prev) => [newScan, ...prev])
  }
  const MILESTONES = [
    { id: 1, name: "Vehicle Intake", status: "COMPLETED", timestamp: new Date(Date.now() - 30 * 60000) },
    { id: 2, name: "QR Scanning", status: "COMPLETED", timestamp: new Date(Date.now() - 20 * 60000) },
    { id: 3, name: "Loading", status: "IN_PROGRESS", timestamp: new Date(Date.now() - 10 * 60000) },
    { id: 4, name: "Document Issuance", status: "PENDING", timestamp: null },
    { id: 5, name: "Exit Gate", status: "PENDING", timestamp: null },
  ]

  return (
    <ProtectedRoute allowedRoles={["ADMIN", "GATE", "OPS"]}>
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
            <h2 className="text-3xl font-bold text-foreground">QR Code Scanning</h2>
            <p className="text-sm text-muted-foreground mt-1">Scan vehicle QR codes to track milestones</p>
          </div>
        </div>

        <main className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Scanner */}
            <div className="lg:col-span-2">
              <QRScanner onScan={handleScan} />
            </div>

            {/* Info Panel */}
            <div className="space-y-4">
              <div className="border-border/50">
                <VisitTimeline milestones={MILESTONES} />
              </div>

              <div>
                <VisitDetails visit={visitData} />
              </div>
            </div>
          </div>

        </main>
      </div>
    </ProtectedRoute>
  )
}
