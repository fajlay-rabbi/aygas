import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ScanHistory({ scans }) {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle>Scan History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {scans.map((scan) => (
            <div
              key={scan.id}
              className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 border border-border/50"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="font-mono text-sm font-medium text-foreground truncate">{scan.data}</p>
                  <p className="text-xs text-muted-foreground">{scan.timestamp.toLocaleTimeString()}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(scan.data)}
                className="text-muted-foreground hover:text-foreground flex-shrink-0"
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
