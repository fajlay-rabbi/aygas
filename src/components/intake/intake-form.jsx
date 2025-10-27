import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AlertCircle, CheckCircle } from "lucide-react"

export function IntakeForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [errors, setErrors] = useState({})
  const [formData, setFormData] = useState({
    vehicleNumber: "",
    vehicleType: "TRUCK",
    driverName: "",
    driverPhone: "",
    driverLicense: "",
    companyName: "",
    orderNumber: "",
    weight: "",
    destination: "",
    notes: "",
  })

  const validateForm = () => {
    const newErrors = {}

    if (!formData.vehicleNumber.trim()) newErrors.vehicleNumber = "Vehicle number is required"
    if (!formData.driverName.trim()) newErrors.driverName = "Driver name is required"
    if (!formData.driverPhone.trim()) newErrors.driverPhone = "Driver phone is required"
    if (!formData.driverLicense.trim()) newErrors.driverLicense = "Driver license is required"
    if (!formData.companyName.trim()) newErrors.companyName = "Company name is required"
    if (!formData.weight || isNaN(formData.weight)) newErrors.weight = "Valid weight is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Create visit record
      const visitId = `VTT-${Date.now()}`
      const visitData = {
        id: visitId,
        ...formData,
        status: "INTAKE",
        createdAt: new Date().toISOString(),
      }

      localStorage.setItem(`visit_${visitId}`, JSON.stringify(visitData))

      setSuccess(true)
      setTimeout(() => {
        router.push(`/visit/${visitId}`)
      }, 1500)
    } catch (error) {
      setErrors({ submit: error.message })
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <Card className="border-green-500/20 bg-green-500/5">
        <CardContent className="p-8 text-center">
          <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Vehicle Registered Successfully</h3>
          <p className="text-sm text-muted-foreground">Redirecting to visit details...</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>Register New Vehicle</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {errors.submit && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
              <AlertCircle className="w-4 h-4 text-destructive" />
              <p className="text-sm text-destructive">{errors.submit}</p>
            </div>
          )}

          {/* Vehicle Information */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Vehicle Information</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Vehicle Number *</label>
                  <Input
                    name="vehicleNumber"
                    placeholder="DH-01-AB-1234"
                    value={formData.vehicleNumber}
                    onChange={handleChange}
                    disabled={loading}
                    className={`bg-input border-border ${errors.vehicleNumber ? "border-destructive" : ""}`}
                  />
                  {errors.vehicleNumber && <p className="text-xs text-destructive mt-1">{errors.vehicleNumber}</p>}
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Vehicle Type</label>
                  <select
                    name="vehicleType"
                    value={formData.vehicleType}
                    onChange={handleChange}
                    disabled={loading}
                    className="w-full px-3 py-2 rounded-lg bg-input border border-border text-foreground text-sm"
                  >
                    <option value="TRUCK">Truck</option>
                    <option value="VAN">Van</option>
                    <option value="PICKUP">Pickup</option>
                    <option value="CONTAINER">Container</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Weight (kg) *</label>
                  <Input
                    name="weight"
                    type="number"
                    placeholder="5000"
                    value={formData.weight}
                    onChange={handleChange}
                    disabled={loading}
                    className={`bg-input border-border ${errors.weight ? "border-destructive" : ""}`}
                  />
                  {errors.weight && <p className="text-xs text-destructive mt-1">{errors.weight}</p>}
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Destination</label>
                  <Input
                    name="destination"
                    placeholder="Warehouse A"
                    value={formData.destination}
                    onChange={handleChange}
                    disabled={loading}
                    className="bg-input border-border"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Driver Information */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Driver Information</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Driver Name *</label>
                <Input
                  name="driverName"
                  placeholder="Ahmed Khan"
                  value={formData.driverName}
                  onChange={handleChange}
                  disabled={loading}
                  className={`bg-input border-border ${errors.driverName ? "border-destructive" : ""}`}
                />
                {errors.driverName && <p className="text-xs text-destructive mt-1">{errors.driverName}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Phone Number *</label>
                  <Input
                    name="driverPhone"
                    placeholder="+880 1234 567890"
                    value={formData.driverPhone}
                    onChange={handleChange}
                    disabled={loading}
                    className={`bg-input border-border ${errors.driverPhone ? "border-destructive" : ""}`}
                  />
                  {errors.driverPhone && <p className="text-xs text-destructive mt-1">{errors.driverPhone}</p>}
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">License Number *</label>
                  <Input
                    name="driverLicense"
                    placeholder="DL-123456"
                    value={formData.driverLicense}
                    onChange={handleChange}
                    disabled={loading}
                    className={`bg-input border-border ${errors.driverLicense ? "border-destructive" : ""}`}
                  />
                  {errors.driverLicense && <p className="text-xs text-destructive mt-1">{errors.driverLicense}</p>}
                </div>
              </div>
            </div>
          </div>

          {/* Company Information */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Company Information</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Company Name *</label>
                  <Input
                    name="companyName"
                    placeholder="ABC Logistics"
                    value={formData.companyName}
                    onChange={handleChange}
                    disabled={loading}
                    className={`bg-input border-border ${errors.companyName ? "border-destructive" : ""}`}
                  />
                  {errors.companyName && <p className="text-xs text-destructive mt-1">{errors.companyName}</p>}
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Order Number</label>
                  <Input
                    name="orderNumber"
                    placeholder="ORD-2024-001"
                    value={formData.orderNumber}
                    onChange={handleChange}
                    disabled={loading}
                    className="bg-input border-border"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Notes</label>
                <textarea
                  name="notes"
                  placeholder="Any additional notes..."
                  value={formData.notes}
                  onChange={handleChange}
                  disabled={loading}
                  rows="3"
                  className="w-full px-3 py-2 rounded-lg bg-input border border-border text-foreground text-sm resize-none"
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => router.back()} disabled={loading} className="flex-1">
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {loading ? "Processing..." : "Register Vehicle"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
