import { useState } from "react"
import { useRouter } from "next/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { OrdersList } from "@/components/orders/orders-list"
import { OrderStats } from "@/components/orders/order-stats"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Search, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function OrdersPage() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("all")

  return (
    <ProtectedRoute allowedRoles={["ADMIN", "OPS", "LND", "FINANCE"]}>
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
            <h2 className="text-3xl font-bold text-foreground">Orders Management</h2>
            <p className="text-sm text-muted-foreground mt-1">Track and manage vehicle orders and shipments</p>
          </div>
        </div>

        <main className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
            <OrderStats />
          </div>

          <Card className="border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Orders</CardTitle>
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search orders..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-input border-border"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-5 mb-6">
                  <TabsTrigger value="all" className="text-xs">
                    All
                  </TabsTrigger>
                  <TabsTrigger value="pending" className="text-xs">
                    Pending
                  </TabsTrigger>
                  <TabsTrigger value="in-transit" className="text-xs">
                    In Transit
                  </TabsTrigger>
                  <TabsTrigger value="delivered" className="text-xs">
                    Delivered
                  </TabsTrigger>
                  <TabsTrigger value="cancelled" className="text-xs">
                    Cancelled
                  </TabsTrigger>
                </TabsList>

                <TabsContent value={activeTab}>
                  <OrdersList searchTerm={searchTerm} status={activeTab} />
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </main>
      </div>
    </ProtectedRoute>
  )
}
