import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { QueueItem } from "./queue-item"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock queue data
const generateMockQueue = () => [
  {
    id: "VTT-001",
    vehicleNumber: "DH-01-AB-1234",
    driverName: "Ahmed Khan",
    status: "INTAKE",
    milestone: "Vehicle Intake",
    arrivalTime: new Date(Date.now() - 15 * 60000),
    estimatedTime: "10 mins",
    priority: "HIGH",
  },
  {
    id: "VTT-002",
    vehicleNumber: "DH-01-AB-5678",
    driverName: "Fatima Ali",
    status: "SCANNING",
    milestone: "QR Scanning",
    arrivalTime: new Date(Date.now() - 25 * 60000),
    estimatedTime: "5 mins",
    priority: "NORMAL",
  },
  {
    id: "VTT-003",
    vehicleNumber: "DH-01-AB-9012",
    driverName: "Hassan Malik",
    status: "LOADING",
    milestone: "Loading",
    arrivalTime: new Date(Date.now() - 35 * 60000),
    estimatedTime: "15 mins",
    priority: "NORMAL",
  },
  {
    id: "VTT-004",
    vehicleNumber: "DH-01-AB-3456",
    driverName: "Zainab Hassan",
    status: "DOCUMENTS",
    milestone: "Document Issuance",
    arrivalTime: new Date(Date.now() - 45 * 60000),
    estimatedTime: "3 mins",
    priority: "LOW",
  },
  {
    id: "VTT-005",
    vehicleNumber: "DH-01-AB-7890",
    driverName: "Muhammad Ali",
    status: "COMPLETED",
    milestone: "Exit",
    arrivalTime: new Date(Date.now() - 60 * 60000),
    estimatedTime: "0 mins",
    priority: "NORMAL",
  },
]

const statusConfig = {
  INTAKE: { label: "Intake", color: "bg-blue-500/10 text-blue-700", icon: "📋" },
  SCANNING: { label: "Scanning", color: "bg-purple-500/10 text-purple-700", icon: "📱" },
  LOADING: { label: "Loading", color: "bg-orange-500/10 text-orange-700", icon: "📦" },
  DOCUMENTS: { label: "Documents", color: "bg-green-500/10 text-green-700", icon: "📄" },
  COMPLETED: { label: "Completed", color: "bg-gray-500/10 text-gray-700", icon: "✓" },
}

export function QueueDashboard() {
  const [queue, setQueue] = useState([])
  const [activeTab, setActiveTab] = useState("all")

  useEffect(() => {
    setQueue(generateMockQueue())

    // Simulate real-time polling every 5 seconds
    const interval = setInterval(() => {
      setQueue((prev) =>
        prev.map((item) => ({
          ...item,
          arrivalTime: new Date(item.arrivalTime.getTime() + 5000),
        })),
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const getFilteredQueue = () => {
    if (activeTab === "all") return queue
    return queue.filter((item) => item.status === activeTab)
  }

  const filteredQueue = getFilteredQueue()

  const statusCounts = {
    all: queue.length,
    INTAKE: queue.filter((q) => q.status === "INTAKE").length,
    SCANNING: queue.filter((q) => q.status === "SCANNING").length,
    LOADING: queue.filter((q) => q.status === "LOADING").length,
    DOCUMENTS: queue.filter((q) => q.status === "DOCUMENTS").length,
    COMPLETED: queue.filter((q) => q.status === "COMPLETED").length,
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>Active Queue</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 mb-6">
            <TabsTrigger value="all" className="text-xs">
              All ({statusCounts.all})
            </TabsTrigger>
            <TabsTrigger value="INTAKE" className="text-xs">
              Intake ({statusCounts.INTAKE})
            </TabsTrigger>
            <TabsTrigger value="SCANNING" className="text-xs">
              Scan ({statusCounts.SCANNING})
            </TabsTrigger>
            <TabsTrigger value="LOADING" className="text-xs">
              Load ({statusCounts.LOADING})
            </TabsTrigger>
            <TabsTrigger value="DOCUMENTS" className="text-xs">
              Docs ({statusCounts.DOCUMENTS})
            </TabsTrigger>
            <TabsTrigger value="COMPLETED" className="text-xs">
              Done ({statusCounts.COMPLETED})
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-3">
            {filteredQueue.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No items in this queue</p>
              </div>
            ) : (
              filteredQueue.map((item) => <QueueItem key={item.id} item={item} statusConfig={statusConfig} />)
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
