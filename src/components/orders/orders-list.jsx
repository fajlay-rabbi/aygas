import { useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronRight, Package } from "lucide-react"

const mockOrders = [
  {
    id: "ORD-2024-001",
    vehicleNumber: "DH-01-AB-1234",
    destination: "Warehouse A",
    status: "in-transit",
    items: 5,
    weight: "2500 kg",
    createdAt: new Date(Date.now() - 2 * 60 * 60000),
    estimatedDelivery: new Date(Date.now() + 4 * 60 * 60000),
  },
  {
    id: "ORD-2024-002",
    vehicleNumber: "DH-01-AB-5678",
    destination: "Warehouse B",
    status: "delivered",
    items: 3,
    weight: "1800 kg",
    createdAt: new Date(Date.now() - 8 * 60 * 60000),
    estimatedDelivery: new Date(Date.now() - 2 * 60 * 60000),
  },
  {
    id: "ORD-2024-003",
    vehicleNumber: "DH-01-AB-9012",
    destination: "Warehouse C",
    status: "pending",
    items: 7,
    weight: "3200 kg",
    createdAt: new Date(Date.now() - 30 * 60000),
    estimatedDelivery: new Date(Date.now() + 6 * 60 * 60000),
  },
  {
    id: "ORD-2024-004",
    vehicleNumber: "DH-01-AB-3456",
    destination: "Warehouse A",
    status: "in-transit",
    items: 4,
    weight: "2100 kg",
    createdAt: new Date(Date.now() - 1 * 60 * 60000),
    estimatedDelivery: new Date(Date.now() + 3 * 60 * 60000),
  },
  {
    id: "ORD-2024-005",
    vehicleNumber: "DH-01-AB-7890",
    destination: "Warehouse D",
    status: "cancelled",
    items: 2,
    weight: "900 kg",
    createdAt: new Date(Date.now() - 24 * 60 * 60000),
    estimatedDelivery: null,
  },
]

const statusConfig = {
  pending: { label: "Pending", color: "bg-blue-500/10 text-blue-700 border-blue-500/20" },
  "in-transit": { label: "In Transit", color: "bg-orange-500/10 text-orange-700 border-orange-500/20" },
  delivered: { label: "Delivered", color: "bg-green-500/10 text-green-700 border-green-500/20" },
  cancelled: { label: "Cancelled", color: "bg-red-500/10 text-red-700 border-red-500/20" },
}

export function OrdersList({ searchTerm, status }) {
  const filteredOrders = useMemo(() => {
    let filtered = mockOrders

    if (status !== "all") {
      filtered = filtered.filter((order) => order.status === status)
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (order) =>
          order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.destination.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    return filtered
  }, [searchTerm, status])

  if (filteredOrders.length === 0) {
    return (
      <div className="text-center py-8">
        <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
        <p className="text-muted-foreground">No orders found</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {filteredOrders.map((order) => {
        const config = statusConfig[order.status]
        return (
          <Card key={order.id} className="border-border/50 hover:border-border transition-colors">
            <CardContent className="p-4">
              <div className="flex items-center justify-between gap-4">
                {/* Left: Order Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="font-mono text-sm font-bold text-foreground">{order.id}</div>
                    <Badge variant="outline" className={`${config.color} border text-xs font-medium`}>
                      {config.label}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs text-muted-foreground">Vehicle</p>
                      <p className="font-medium text-foreground">{order.vehicleNumber}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Destination</p>
                      <p className="font-medium text-foreground">{order.destination}</p>
                    </div>
                  </div>
                </div>

                {/* Middle: Details */}
                <div className="flex items-center gap-6 text-sm">
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Items</p>
                    <p className="font-medium text-foreground">{order.items}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Weight</p>
                    <p className="font-medium text-foreground">{order.weight}</p>
                  </div>
                  {order.estimatedDelivery && (
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Est. Delivery</p>
                      <p className="font-medium text-foreground">{order.estimatedDelivery.toLocaleDateString()}</p>
                    </div>
                  )}
                </div>

                {/* Right: Action */}
                <Button variant="ghost" size="sm" className="gap-2 text-primary hover:bg-primary/10 flex-shrink-0">
                  View
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
