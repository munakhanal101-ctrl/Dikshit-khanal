import { useState } from 'react'
import { FileText, Download, Share2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { PageHeader } from '@/components/shared/PageHeader'
import { prescriptions } from '@/data/mockData'
import { formatDate } from '@/utils/formatDate'
import type { Prescription } from '@/types'

export default function Prescriptions() {
  const [selected, setSelected] = useState<Prescription | null>(null)

  return (
    <div>
      <PageHeader
        title="Prescriptions"
        subtitle="Your prescription history. Demo data only."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {prescriptions.map((rx, i) => (
          <motion.div
            key={rx.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">{rx.provider}</p>
                    <p className="text-sm text-muted-foreground">{rx.clinic}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">Prescription date</p>
                <p className="font-medium mb-3">{formatDate(rx.date)}</p>
                <p className="text-sm text-muted-foreground mb-1">Medications</p>
                <p className="font-medium mb-4">{rx.medications.length} prescribed</p>
                <Button className="w-full" onClick={() => setSelected(rx)}>
                  View Prescription
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        {selected && (
          <DialogContent onClose={() => setSelected(null)} className="max-w-md">
            <DialogHeader>
              <DialogTitle>Prescription</DialogTitle>
            </DialogHeader>
            <div className="px-6 pb-4">
              <div className="border-2 border-dashed border-border rounded-xl p-6 bg-muted/30 font-mono text-sm space-y-4">
                <div className="text-center border-b border-border pb-4">
                  <p className="font-bold text-base">{selected.clinic}</p>
                  <p className="text-muted-foreground">{selected.provider}</p>
                  <p className="text-xs text-muted-foreground mt-1">{formatDate(selected.date)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Patient: Maya Sharma (Demo)</p>
                  <div className="space-y-3">
                    {selected.medications.map((med) => (
                      <div key={med.name} className="border-l-2 border-primary pl-3">
                        <p className="font-semibold">{med.name} {med.dosage}</p>
                        <p className="text-muted-foreground">{med.frequency}</p>
                        <p className="text-muted-foreground">Duration: {med.duration}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="border-t border-border pt-4 text-center">
                  <p className="text-xs text-muted-foreground">Demo prescription — not valid for medical use</p>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => {}}>
                <Download className="h-4 w-4" />
                Download
              </Button>
              <Button onClick={() => {}}>
                <Share2 className="h-4 w-4" />
                Share
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </div>
  )
}
