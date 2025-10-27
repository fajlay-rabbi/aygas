import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function VisitLayout({ children, params }) {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="space-y-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          {children}
        </TabsContent>

        <TabsContent value="orders" className="mt-6">
          <VisitOrders visitId={params.id} />
        </TabsContent>

        <TabsContent value="documents" className="mt-6">
          <VisitDocuments visitId={params.id} />
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <VisitHistory visitId={params.id} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function VisitOrders({ visitId }) {
  const mockOrders = [
    {
      id: "ORD-001",
      items: 5,
      weight: "2500 kg",
      status: "LOADED",
    },
    {
      id: "ORD-002",
      items: 3,
      weight: "1800 kg",
      status: "PENDING",
    },
  ]

  return (
    <div className="space-y-3">
      {mockOrders.map((order) => (
        <Card key={order.id} className="border-border/50 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-sm font-bold text-foreground">{order.id}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {order.items} items • {order.weight}
              </p>
            </div>
            <Badge
              className={order.status === "LOADED" ? "bg-green-500/20 text-green-700" : "bg-blue-500/20 text-blue-700"}
            >
              {order.status}
            </Badge>
          </div>
        </Card>
      ))}
    </div>
  )
}

function VisitDocuments({ visitId }) {
  const mockDocuments = [
    { id: 1, name: "Delivery Note", status: "ISSUED", date: new Date() },
    { id: 2, name: "Invoice", status: "PENDING", date: null },
    { id: 3, name: "Receipt", status: "PENDING", date: null },
  ]

  return (
    <div className="space-y-3">
      {mockDocuments.map((doc) => (
        <Card key={doc.id} className="border-border/50 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">{doc.name}</p>
              {doc.date && <p className="text-xs text-muted-foreground mt-1">{doc.date.toLocaleString()}</p>}
            </div>
            <Badge
              className={doc.status === "ISSUED" ? "bg-green-500/20 text-green-700" : "bg-gray-500/20 text-gray-700"}
            >
              {doc.status}
            </Badge>
          </div>
        </Card>
      ))}
    </div>
  )
}

function VisitHistory({ visitId }) {
  const mockHistory = [
    { id: 1, action: "Vehicle Registered", timestamp: new Date(Date.now() - 30 * 60000), user: "Gate Operator" },
    { id: 2, action: "QR Code Scanned", timestamp: new Date(Date.now() - 20 * 60000), user: "Scanner" },
    { id: 3, action: "Loading Started", timestamp: new Date(Date.now() - 10 * 60000), user: "Loader" },
  ]

  return (
    <div className="space-y-3">
      {mockHistory.map((item) => (
        <Card key={item.id} className="border-border/50 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">{item.action}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {item.timestamp.toLocaleString()} • {item.user}
              </p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
