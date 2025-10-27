import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Edit2, Trash2 } from "lucide-react"

const mockUsers = [
  { id: 1, name: "Ahmed Khan", email: "ahmed@vtt.com", role: "GATE", status: "ACTIVE", lastLogin: "2 hours ago" },
  { id: 2, name: "Fatima Ali", email: "fatima@vtt.com", role: "OPS", status: "ACTIVE", lastLogin: "30 mins ago" },
  { id: 3, name: "Hassan Malik", email: "hassan@vtt.com", role: "LND", status: "ACTIVE", lastLogin: "1 hour ago" },
  {
    id: 4,
    name: "Zainab Hassan",
    email: "zainab@vtt.com",
    role: "FINANCE",
    status: "INACTIVE",
    lastLogin: "3 days ago",
  },
  { id: 5, name: "Muhammad Ali", email: "muhammad@vtt.com", role: "GUARD", status: "ACTIVE", lastLogin: "15 mins ago" },
]

const roleColors = {
  ADMIN: "bg-purple-500/20 text-purple-700",
  GATE: "bg-blue-500/20 text-blue-700",
  OPS: "bg-green-500/20 text-green-700",
  LND: "bg-orange-500/20 text-orange-700",
  FINANCE: "bg-pink-500/20 text-pink-700",
  GUARD: "bg-gray-500/20 text-gray-700",
  VIEWER: "bg-cyan-500/20 text-cyan-700",
}

export function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [users, setUsers] = useState(mockUsers)

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <Card className="border-border/50">
      <CardHeader>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[220px] md:min-w-[300px] max-w-[400px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-input border-border w-full"
            />
          </div>

          <Button className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground whitespace-nowrap">
            <Plus className="w-4 h-4" />
            Add User
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Name</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Email</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Role</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Last Login</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                  <td className="py-3 px-4 font-medium text-foreground">{user.name}</td>
                  <td className="py-3 px-4 text-muted-foreground">{user.email}</td>
                  <td className="py-3 px-4">
                    <Badge className={`${roleColors[user.role]} border-0 text-xs`}>{user.role}</Badge>
                  </td>
                  <td className="py-3 px-4">
                    <Badge
                      className={`${user.status === "ACTIVE" ? "bg-green-500/20 text-green-700" : "bg-gray-500/20 text-gray-700"} border-0 text-xs`}
                    >
                      {user.status}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground text-xs">{user.lastLogin}</td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-destructive hover:bg-destructive/10">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
