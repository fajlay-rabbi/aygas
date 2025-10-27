import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Search } from "lucide-react"

const mockAuditLog = [
  {
    id: 1,
    action: "User Login",
    user: "Ahmed Khan",
    details: "Logged in from 192.168.1.100",
    timestamp: new Date(Date.now() - 5 * 60000),
    status: "SUCCESS",
  },
  {
    id: 2,
    action: "Vehicle Registered",
    user: "Fatima Ali",
    details: "Vehicle DH-01-AB-1234 registered",
    timestamp: new Date(Date.now() - 15 * 60000),
    status: "SUCCESS",
  },
  {
    id: 3,
    action: "Settings Changed",
    user: "Admin",
    details: "System timezone updated",
    timestamp: new Date(Date.now() - 30 * 60000),
    status: "SUCCESS",
  },
  {
    id: 4,
    action: "Failed Login",
    user: "Unknown",
    details: "Invalid credentials from 192.168.1.50",
    timestamp: new Date(Date.now() - 45 * 60000),
    status: "FAILED",
  },
  {
    id: 5,
    action: "User Deleted",
    user: "Admin",
    details: "User account removed",
    timestamp: new Date(Date.now() - 60 * 60000),
    status: "SUCCESS",
  },
]

export function AuditLog() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredLog = mockAuditLog.filter(
    (log) =>
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>Audit Log</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search audit log..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-input border-border"
          />
        </div>

        <div className="space-y-3">
          {filteredLog.map((log) => (
            <div key={log.id} className="p-4 rounded-lg border border-border/50 hover:border-border transition-colors">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div>
                    <p className="font-medium text-foreground">{log.action}</p>
                    <p className="text-xs text-muted-foreground mt-1">{log.details}</p>
                  </div>
                </div>
                <Badge
                  className={`${log.status === "SUCCESS" ? "bg-green-500/20 text-green-700" : "bg-red-500/20 text-red-700"} border-0 text-xs`}
                >
                  {log.status}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{log.user}</span>
                <span>{log.timestamp.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
