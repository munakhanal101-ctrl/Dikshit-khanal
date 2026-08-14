import { Plus, AlertTriangle } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/PageHeader'
import { allergies } from '@/data/mockData'
import { formatShortDate } from '@/utils/formatDate'

const severityVariant = {
  mild: 'secondary' as const,
  moderate: 'warning' as const,
  severe: 'danger' as const,
}

export default function Allergies() {
  return (
    <div>
      <PageHeader
        title="Allergies & Reactions"
        subtitle="Keep your allergy information up to date. Demo data only."
        action={
          <Button>
            <Plus className="h-4 w-4" />
            Add Allergy
          </Button>
        }
      />

      {/* Warning Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <Card className="border-amber-200 bg-amber-50/50">
          <CardContent className="p-5 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800">
              Make sure healthcare providers know about these allergies before treatment.
            </p>
          </CardContent>
        </Card>
      </motion.div>

      <h2 className="text-lg font-semibold mb-4">Known Allergies</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {allergies.map((allergy, i) => (
          <motion.div
            key={allergy.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-l-4 border-l-amber-500 hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground">{allergy.name}</h3>
                  <Badge variant={severityVariant[allergy.severity]}>{allergy.severity}</Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Reaction</p>
                    <p className="font-medium">{allergy.reaction}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Diagnosed</p>
                    <p className="font-medium">{formatShortDate(allergy.diagnosedDate)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
