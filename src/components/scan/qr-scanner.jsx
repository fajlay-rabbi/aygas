import { useState, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AlertCircle, Camera, Zap } from "lucide-react"

export function QRScanner({ onScan }) {
  const [manualInput, setManualInput] = useState("")
  const [error, setError] = useState("")
  const [cameraActive, setCameraActive] = useState(false)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    if (cameraActive) {
      startCamera()
    }
    return () => {
      stopCamera()
    }
  }, [cameraActive])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch {
      setError("Unable to access camera. Please check permissions.")
      setCameraActive(false)
    }
  }

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach((track) => track.stop())
    }
  }

  const captureFrame = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext("2d")
      context.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height)

      // Simulate QR code detection
      const qrData = `VTT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
      onScan(qrData)
      setManualInput("")
      setError("")
    }
  }

  const handleManualScan = (e) => {
    e.preventDefault()
    if (!manualInput.trim()) {
      setError("Please enter a QR code value")
      return
    }

    onScan(manualInput)
    setManualInput("")
    setError("")
  }

  return (
    <div className="space-y-4">
      {/* Camera Scanner */}
      <Card className="border-border/50 overflow-hidden">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="w-5 h-5" />
            Camera Scanner
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
              <AlertCircle className="w-4 h-4 text-destructive" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
            {cameraActive ? (
              <>
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                <canvas ref={canvasRef} className="hidden" width="640" height="480" />

                {/* Scanning Frame */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 border-2 border-primary rounded-lg opacity-50"></div>
                </div>

                {/* Scanning Animation */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-1 bg-gradient-to-b from-transparent via-primary to-transparent animate-pulse"></div>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full gap-4">
                <Camera className="w-12 h-12 text-muted-foreground" />
                <p className="text-muted-foreground text-sm">Camera not active</p>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <Button
              onClick={() => setCameraActive(!cameraActive)}
              className={`flex-1 gap-2 ${cameraActive ? "bg-destructive hover:bg-destructive/90" : "bg-primary hover:bg-primary/90"} text-primary-foreground`}
            >
              <Camera className="w-4 h-4" />
              {cameraActive ? "Stop Camera" : "Start Camera"}
            </Button>
            {cameraActive && (
              <Button onClick={captureFrame} className="flex-1 gap-2 bg-green-600 hover:bg-green-700 text-white">
                <Zap className="w-4 h-4" />
                Capture
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Manual Input */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base">Manual Entry</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleManualScan} className="space-y-3">
            <div>
              <label className="text-sm font-medium text-foreground block mb-2">QR Code Value</label>
              <Input
                type="text"
                placeholder="VTT-XXXXXXXXX"
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                className="bg-input border-border"
              />
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Process Scan
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
