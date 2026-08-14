import { useState, useMemo } from 'react'
import { Search, FlaskConical } from 'lucide-react'
import { motion } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { PageHeader } from '@/components/shared/PageHeader'
import { CardListSkeleton } from '@/components/shared/LoadingSkeleton'
import { EmptyState } from '@/components/shared/EmptyState'
import { useLoadingState } from '@/hooks/useLoadingState'
import { labReports } from '@/data/mockData'
import { formatShortDate } from '@/utils/formatDate'
import type { LabReport } from '@/types'

const statusVariant = {
  normal: 'success' as const,
  abnormal: 'danger' as const,
  borderline: 'warning' as const,
}

export default function LabReports() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedReport, setSelectedReport] = useState<LabReport | null>(null)
  const isLoading = useLoadingState(700)

  const filtered = useMemo(() => {
    return labReports.filter(
      (r) =>
        !searchQuery ||
        r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.provider.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [searchQuery])

  if (isLoading) {
    return (
      <div>
        <PageHeader title="Lab Reports" subtitle="View and manage your lab test results." />
        <CardListSkeleton count={4} />
      </div>
    )
  }

  return (
    <div>
      <PageHeader title="Lab Reports" subtitle="View and manage your lab test results. Demo data only." />

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search reports..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<FlaskConical className="h-8 w-8" />}
          title="No lab reports yet"
          description="Your lab reports will appear here when added."
          actionLabel="Add Lab Report"
          onAction={() => {}}
        />
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {filtered.map((report, i) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedReport(report)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                        <FlaskConical className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{report.name}</h3>
                        <p className="text-sm text-muted-foreground">{report.provider}</p>
                      </div>
                    </div>
                    <Badge variant="success">{report.status}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">{formatShortDate(report.date)}</p>
                    <Button variant="ghost" size="sm" className="text-primary">
                      View Report
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Report Modal */}
      <Dialog open={!!selectedReport} onOpenChange={() => setSelectedReport(null)}>
        {selectedReport && (
          <DialogContent onClose={() => setSelectedReport(null)} className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{selectedReport.name}</DialogTitle>
              <DialogDescription>
                {selectedReport.provider} · {formatShortDate(selectedReport.date)}
              </DialogDescription>
            </DialogHeader>
            <div className="px-6 pb-2">
              <div className="rounded-lg border border-border overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-muted/50">
                      <th className="text-left p-3 font-medium">Test</th>
                      <th className="text-left p-3 font-medium">Result</th>
                      <th className="text-left p-3 font-medium hidden sm:table-cell">Reference</th>
                      <th className="text-left p-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedReport.results.map((result) => (
                      <tr key={result.test} className="border-t border-border">
                        <td className="p-3">{result.test}</td>
                        <td className="p-3 font-medium">{result.result}</td>
                        <td className="p-3 text-muted-foreground hidden sm:table-cell">{result.referenceRange}</td>
                        <td className="p-3">
                          <Badge variant={statusVariant[result.status]}>{result.status}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted-foreground mt-4 p-3 bg-amber-50 rounded-lg border border-amber-100">
                Demo data only. This interface does not provide medical advice.
              </p>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  )
}
