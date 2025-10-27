import { useState } from "react"
import { useRouter } from "next/navigation"
import { ProtectedRoute } from "@/components/protected-route"
import { IntakeForm } from "@/components/intake/intake-form"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function IntakePage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("new")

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
            <h2 className="text-3xl font-bold text-foreground">Vehicle Intake</h2>
            <p className="text-sm text-muted-foreground mt-1">Register and process incoming vehicles</p>
          </div>
        </div>

        <main className="flex-1 overflow-auto p-6">
          <IntakeForm />
        </main>
      </div>
    </ProtectedRoute>
  )
}
