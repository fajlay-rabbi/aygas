import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Printer, AlertCircle } from "lucide-react"

export function VisitActions({ visitId, status }) {
  const handlePrintSticker = () => {
    alert("Printing sticker for " + visitId)
  }

  const handleCompleteVisit = () => {
    alert("Marking visit as complete")
  }

  const handleReportIssue = () => {
    alert("Reporting issue for " + visitId)
  }

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-base">Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <Button
          onClick={handlePrintSticker}
          className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Printer className="w-4 h-4" />
          Print Sticker
        </Button>

        {status !== "COMPLETED" && (
          <Button onClick={handleCompleteVisit} className="w-full gap-2 bg-green-600 hover:bg-green-700 text-white">
            <CheckCircle className="w-4 h-4" />
            Complete Visit
          </Button>
        )}

        <Button
          onClick={handleReportIssue}
          variant="outline"
          className="w-full gap-2 border-destructive/50 text-destructive hover:bg-destructive/10 bg-transparent"
        >
          <AlertCircle className="w-4 h-4" />
          Report Issue
        </Button>
      </CardContent>
    </Card>
  )
}
