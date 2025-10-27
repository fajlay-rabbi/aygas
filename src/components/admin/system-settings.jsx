import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AlertCircle, Save } from "lucide-react"

export function SystemSettings() {
  const [settings, setSettings] = useState({
    systemName: "VTT Plant Gate Orchestration",
    timezone: "Asia/Dhaka",
    pollingInterval: "5",
    maxQueueSize: "100",
    sessionTimeout: "30",
    maintenanceMode: false,
  })

  const [saved, setSaved] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
    setSaved(false)
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="space-y-6">
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">System Name</label>
            <Input
              name="systemName"
              value={settings.systemName}
              onChange={handleChange}
              className="bg-input border-border"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Timezone</label>
            <select
              name="timezone"
              value={settings.timezone}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg bg-input border border-border text-foreground text-sm"
            >
              <option value="Asia/Dhaka">Asia/Dhaka</option>
              <option value="UTC">UTC</option>
              <option value="Asia/Kolkata">Asia/Kolkata</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">Polling Interval (seconds)</label>
              <Input
                name="pollingInterval"
                type="number"
                value={settings.pollingInterval}
                onChange={handleChange}
                className="bg-input border-border"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground block mb-2">Max Queue Size</label>
              <Input
                name="maxQueueSize"
                type="number"
                value={settings.maxQueueSize}
                onChange={handleChange}
                className="bg-input border-border"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Session Timeout (minutes)</label>
            <Input
              name="sessionTimeout"
              type="number"
              value={settings.sessionTimeout}
              onChange={handleChange}
              className="bg-input border-border"
            />
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg bg-orange-500/5 border border-orange-500/20">
            <input
              type="checkbox"
              name="maintenanceMode"
              checked={settings.maintenanceMode}
              onChange={handleChange}
              className="w-4 h-4 rounded"
            />
            <div>
              <p className="text-sm font-medium text-foreground">Maintenance Mode</p>
              <p className="text-xs text-muted-foreground">Disable system for maintenance</p>
            </div>
          </div>

          <Button onClick={handleSave} className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
            <Save className="w-4 h-4" />
            Save Settings
          </Button>

          {saved && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-green-500/10 border border-green-500/20">
              <AlertCircle className="w-4 h-4 text-green-600" />
              <p className="text-sm text-green-600">Settings saved successfully</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
