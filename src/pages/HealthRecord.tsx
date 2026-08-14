import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/PageHeader'
import { RecordSection } from '@/components/shared/RecordSection'
import {
  patient,
  medicalConditions,
  allergies,
  medications,
  vaccinations,
  procedures,
  labReports,
  prescriptions,
} from '@/data/mockData'
import { formatDate, formatShortDate } from '@/utils/formatDate'

export default function HealthRecord() {
  const activeMeds = medications.filter((m) => m.status === 'active')

  return (
    <div>
      <PageHeader
        title="My Health Record"
        subtitle="Your complete health information in one place."
        badge={<Badge variant="secondary">Demo Patient</Badge>}
      />

      {/* Patient Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white text-xl font-bold shrink-0">
                {patient.avatar}
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 flex-1">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Patient</p>
                  <p className="font-semibold">{patient.name}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Date of Birth</p>
                  <p className="font-semibold">{formatDate(patient.dateOfBirth)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Blood Type</p>
                  <p className="font-semibold">{patient.bloodType}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Emergency Contact</p>
                  <p className="font-semibold">{patient.emergencyContact.name}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        <RecordSection title="Medical Conditions" viewAllHref="/timeline" onAdd={() => {}}>
          <div className="space-y-3">
            {medicalConditions.map((condition) => (
              <div key={condition.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div>
                  <p className="font-medium text-sm">{condition.name}</p>
                  <p className="text-xs text-muted-foreground">{condition.provider}</p>
                </div>
                <Badge variant={condition.status === 'active' ? 'warning' : 'success'}>
                  {condition.status}
                </Badge>
              </div>
            ))}
          </div>
        </RecordSection>

        <RecordSection title="Allergies" viewAllHref="/allergies" onAdd={() => {}}>
          <div className="space-y-3">
            {allergies.map((allergy) => (
              <div key={allergy.id} className="flex items-center justify-between p-3 rounded-lg bg-amber-50/50 border border-amber-100">
                <div>
                  <p className="font-medium text-sm">{allergy.name}</p>
                  <p className="text-xs text-muted-foreground">Reaction: {allergy.reaction}</p>
                </div>
                <Badge variant="warning">{allergy.severity}</Badge>
              </div>
            ))}
          </div>
        </RecordSection>

        <RecordSection title="Medications" viewAllHref="/medications" onAdd={() => {}}>
          <div className="space-y-3">
            {activeMeds.map((med) => (
              <div key={med.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div>
                  <p className="font-medium text-sm">{med.name}</p>
                  <p className="text-xs text-muted-foreground">{med.dosage} · {med.frequency}</p>
                </div>
                <Badge variant="success">Active</Badge>
              </div>
            ))}
          </div>
        </RecordSection>

        <RecordSection title="Vaccinations" onAdd={() => {}}>
          <div className="space-y-3">
            {vaccinations.map((vax) => (
              <div key={vax.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div>
                  <p className="font-medium text-sm">{vax.name}</p>
                  <p className="text-xs text-muted-foreground">{formatShortDate(vax.date)} · {vax.provider}</p>
                </div>
              </div>
            ))}
          </div>
        </RecordSection>

        <RecordSection title="Previous Procedures" onAdd={() => {}}>
          <div className="space-y-3">
            {procedures.map((proc) => (
              <div key={proc.id} className="p-3 rounded-lg bg-muted/50">
                <p className="font-medium text-sm">{proc.name}</p>
                <p className="text-xs text-muted-foreground">{formatShortDate(proc.date)} · {proc.provider}</p>
              </div>
            ))}
          </div>
        </RecordSection>

        <RecordSection title="Lab Reports" viewAllHref="/lab-reports" onAdd={() => {}}>
          <div className="space-y-3">
            {labReports.slice(0, 3).map((report) => (
              <Link key={report.id} to="/lab-reports" className="block">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                  <div>
                    <p className="font-medium text-sm">{report.name}</p>
                    <p className="text-xs text-muted-foreground">{formatShortDate(report.date)} · {report.provider}</p>
                  </div>
                  <Badge variant="success">{report.status}</Badge>
                </div>
              </Link>
            ))}
          </div>
        </RecordSection>

        <RecordSection title="Prescriptions" viewAllHref="/prescriptions" onAdd={() => {}}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {prescriptions.map((rx) => (
              <Link key={rx.id} to="/prescriptions" className="block">
                <div className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                  <p className="font-medium text-sm">{rx.provider}</p>
                  <p className="text-xs text-muted-foreground">{formatShortDate(rx.date)} · {rx.clinic}</p>
                  <p className="text-xs text-primary mt-1">{rx.medications.length} medication{rx.medications.length > 1 ? 's' : ''}</p>
                </div>
              </Link>
            ))}
          </div>
        </RecordSection>
      </div>
    </div>
  )
}
