import { Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/PageHeader'
import { medications } from '@/data/mockData'
import { formatShortDate } from '@/utils/formatDate'

function MedicationCard({ med }: { med: typeof medications[0] }) {
  const statusVariant = med.status === 'active' ? 'success' : med.status === 'completed' ? 'secondary' : 'outline'

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-semibold text-foreground">{med.name}</h3>
            <p className="text-sm text-muted-foreground">{med.dosage}</p>
          </div>
          <Badge variant={statusVariant}>{med.status}</Badge>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-xs text-muted-foreground">Frequency</p>
            <p className="font-medium">{med.frequency}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Prescribed by</p>
            <p className="font-medium">{med.prescribedBy}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Start date</p>
            <p className="font-medium">{formatShortDate(med.startDate)}</p>
          </div>
          {med.endDate && (
            <div>
              <p className="text-xs text-muted-foreground">End date</p>
              <p className="font-medium">{formatShortDate(med.endDate)}</p>
            </div>
          )}
        </div>
        {med.instructions && (
          <p className="text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
            {med.instructions}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

export default function Medications() {
  const active = medications.filter((m) => m.status === 'active')
  const completed = medications.filter((m) => m.status === 'completed')
  const past = medications.filter((m) => m.status === 'past')

  return (
    <div>
      <PageHeader
        title="Medications"
        subtitle="Track your current and past medications. Demo data only."
        action={
          <Button>
            <Plus className="h-4 w-4" />
            Add Medication
          </Button>
        }
      />

      <div className="space-y-8">
        {[
          { title: 'Active', items: active },
          { title: 'Completed', items: completed },
          { title: 'Past', items: past },
        ].map((section, si) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: si * 0.1 }}
          >
            <h2 className="text-lg font-semibold mb-4">{section.title}</h2>
            {section.items.length === 0 ? (
              <p className="text-sm text-muted-foreground py-8 text-center bg-muted/50 rounded-xl">
                No {section.title.toLowerCase()} medications.
              </p>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {section.items.map((med) => (
                  <MedicationCard key={med.id} med={med} />
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
