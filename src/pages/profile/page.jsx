import { useState } from "react"
import { useAuth } from "@/app/context/auth-context"
import { ProtectedRoute } from "@/components/protected-route"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Save, Lock } from "lucide-react"
import { useRouter } from "next/navigation"

export default function ProfilePage() {
  const { user } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("profile")
  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "+880 1234 567890",
    department: "Operations",
  })
  const [passwordData, setPasswordData] = useState({
    current: "",
    new: "",
    confirm: "",
  })
  const [saved, setSaved] = useState(false)

  const handleProfileChange = (e) => {
    const { name, value } = e.target
    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }))
    setSaved(false)
  }

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSaveProfile = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleChangePassword = () => {
    if (passwordData.new !== passwordData.confirm) {
      alert("Passwords do not match")
      return
    }
    alert("Password changed successfully")
    setPasswordData({ current: "", new: "", confirm: "" })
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
            <h2 className="text-3xl font-bold text-foreground">Profile Settings</h2>
            <p className="text-sm text-muted-foreground mt-1">Manage your account and preferences</p>
          </div>
        </div>

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-2xl">
            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b border-border">
              <button
                onClick={() => setActiveTab("profile")}
                className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === "profile"
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Profile
              </button>
              <button
                onClick={() => setActiveTab("security")}
                className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === "security"
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Security
              </button>
              <button
                onClick={() => setActiveTab("preferences")}
                className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === "preferences"
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Preferences
              </button>
            </div>

            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="space-y-6">
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-2xl font-bold text-primary">{user?.name?.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{user?.name}</p>
                        <Badge className="bg-primary/20 text-primary border-0 mt-1">{user?.role}</Badge>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Full Name</label>
                      <Input
                        name="name"
                        value={profileData.name}
                        onChange={handleProfileChange}
                        className="bg-input border-border"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Email</label>
                      <Input
                        name="email"
                        type="email"
                        value={profileData.email}
                        onChange={handleProfileChange}
                        className="bg-input border-border"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Phone</label>
                      <Input
                        name="phone"
                        value={profileData.phone}
                        onChange={handleProfileChange}
                        className="bg-input border-border"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Department</label>
                      <Input
                        name="department"
                        value={profileData.department}
                        onChange={handleProfileChange}
                        className="bg-input border-border"
                      />
                    </div>

                    <Button
                      onClick={handleSaveProfile}
                      className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      <Save className="w-4 h-4" />
                      Save Changes
                    </Button>

                    {saved && (
                      <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                        <p className="text-sm text-green-600">Profile updated successfully</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lock className="w-5 h-5" />
                      Change Password
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Current Password</label>
                      <Input
                        name="current"
                        type="password"
                        value={passwordData.current}
                        onChange={handlePasswordChange}
                        className="bg-input border-border"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">New Password</label>
                      <Input
                        name="new"
                        type="password"
                        value={passwordData.new}
                        onChange={handlePasswordChange}
                        className="bg-input border-border"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Confirm Password</label>
                      <Input
                        name="confirm"
                        type="password"
                        value={passwordData.confirm}
                        onChange={handlePasswordChange}
                        className="bg-input border-border"
                      />
                    </div>

                    <Button
                      onClick={handleChangePassword}
                      className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      <Lock className="w-4 h-4" />
                      Update Password
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle>Active Sessions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 rounded-lg bg-secondary/50 border border-border/50">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-foreground">Current Session</p>
                        <Badge className="bg-green-500/20 text-green-700 border-0 text-xs">Active</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">Browser: Chrome on Windows</p>
                      <p className="text-xs text-muted-foreground">IP: 192.168.1.100</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Preferences Tab */}
            {activeTab === "preferences" && (
              <div className="space-y-6">
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle>Notification Preferences</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 border border-border/50">
                      <div>
                        <p className="font-medium text-foreground">Queue Updates</p>
                        <p className="text-xs text-muted-foreground">Get notified of queue changes</p>
                      </div>
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 border border-border/50">
                      <div>
                        <p className="font-medium text-foreground">Order Alerts</p>
                        <p className="text-xs text-muted-foreground">Get notified of order status changes</p>
                      </div>
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 border border-border/50">
                      <div>
                        <p className="font-medium text-foreground">System Alerts</p>
                        <p className="text-xs text-muted-foreground">Get notified of system issues</p>
                      </div>
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded" />
                    </div>

                    <Button className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
                      <Save className="w-4 h-4" />
                      Save Preferences
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle>Display Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Theme</label>
                      <select className="w-full px-3 py-2 rounded-lg bg-input border border-border text-foreground text-sm">
                        <option value="light">Light</option>
                        <option value="dark">Dark</option>
                        <option value="auto">Auto</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground block mb-2">Date Format</label>
                      <select className="w-full px-3 py-2 rounded-lg bg-input border border-border text-foreground text-sm">
                        <option value="dd/mm/yyyy">DD/MM/YYYY</option>
                        <option value="mm/dd/yyyy">MM/DD/YYYY</option>
                        <option value="yyyy-mm-dd">YYYY-MM-DD</option>
                      </select>
                    </div>

                    <Button className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
                      <Save className="w-4 h-4" />
                      Save Settings
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
