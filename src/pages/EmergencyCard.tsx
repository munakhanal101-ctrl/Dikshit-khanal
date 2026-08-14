import { useState } from 'react'
import { motion } from 'framer-motion'
import { Siren, Share2, X, AlertTriangle, Phone, Droplets, Pill } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/PageHeader'
import { patient, allergies, medications, healthSummary } from '@/data/mockData'
import { formatDate } from '@/utils/formatDate'

export default function EmergencyCard() {
  const [showEmergency, setShowEmergency] = useState(false)
  const activeMeds = medications.filter((m) => m.status === 'active')

  if (showEmergency) {
    return (
      <div className="fixed inset-0 z-50 bg-red-600 text-white overflow-y-auto">
        <div className="max-w-lg mx-auto p-6 min-h-screen flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Siren className="h-6 w-6" />
              <span className="font-bold text-lg">EMERGENCY</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10"
              onClick={() => setShowEmergency(false)}
              aria-label="Close emergency view"
            >
              <X className="h-6 w-6" />
            </Button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 space-y-6"
          >
            {/* Allergies - Priority 1 */}
            <div className="bg-white/10 rounded-xl p-5 border border-white/20">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="h-5 w-5" />
                <h2 className="font-bold text-lg">ALLERGIES</h2>
              </div>
              {allergies.map((allergy) => (
                <div key={allergy.id} className="mb-2 last:mb-0">
                  <p className="text-xl font-bold">{allergy.name}</p>
                  <p className="text-white/80">{allergy.reaction}</p>
                </div>
              ))}
            </div>

            {/* Blood Type - Priority 2 */}
            <div className="bg-white/10 rounded-xl p-5 border border-white/20">
              <div className="flex items-center gap-2 mb-2">
                <Droplets className="h-5 w-5" />
                <h2 className="font-bold">BLOOD TYPE</h2>
              </div>
              <p className="text-4xl font-bold">{patient.bloodType}</p>
            </div>

            {/* Medications - Priority 3 */}
            <div className="bg-white/10 rounded-xl p-5 border border-white/20">
              <div className="flex items-center gap-2 mb-3">
                <Pill className="h-5 w-5" />
                <h2 className="font-bold">CURRENT MEDICATIONS</h2>
              </div>
              {activeMeds.map((med) => (
                <div key={med.id} className="mb-2 last:mb-0">
                  <p className="font-semibold">{med.name} — {med.dosage}</p>
                  <p className="text-white/80 text-sm">{med.frequency}</p>
                </div>
              ))}
            </div>

            {/* Emergency Contact - Priority 4 */}
            <div className="bg-white/10 rounded-xl p-5 border border-white/20">
              <div className="flex items-center gap-2 mb-2">
                <Phone className="h-5 w-5" />
                <h2 className="font-bold">EMERGENCY CONTACT</h2>
              </div>
              <p className="text-xl font-bold">{patient.emergencyContact.name}</p>
              <p className="text-white/80">{patient.emergencyContact.relationship}</p>
              <p className="text-lg font-medium mt-1">{patient.emergencyContact.phone}</p>
            </div>
          </motion.div>

          <div className="mt-6 space-y-3">
            <Button className="w-full bg-white text-red-600 hover:bg-white/90 h-12 text-base font-semibold">
              <Share2 className="h-5 w-5" />
              Share Emergency Information
            </Button>
            <p className="text-xs text-white/60 text-center">
              Demo interface. Verify medical information with a healthcare professional.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        title="Emergency Health Card"
        subtitle="Critical health information for emergencies. Optimized for quick access."
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="border-2 border-red-200 bg-gradient-to-br from-red-50 to-white overflow-hidden">
          <CardContent className="p-0">
            <div className="bg-red-600 text-white px-6 py-4 flex items-center gap-3">
              <Siren className="h-6 w-6" />
              <div>
                <h2 className="font-bold text-lg tracking-wide">EMERGENCY HEALTH INFORMATION</h2>
                <p className="text-white/80 text-sm">Demo Patient — {patient.name}</p>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Patient</p>
                  <p className="text-lg font-semibold">{patient.name}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Blood Type</p>
                  <p className="text-2xl font-bold text-red-600">{patient.bloodType}</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Known Allergies</p>
                <div className="flex flex-wrap gap-2">
                  {allergies.map((a) => (
                    <Badge key={a.id} variant="danger" className="text-sm px-3 py-1">
                      {a.name} — {a.reaction}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Current Medications</p>
                <p className="font-semibold">{healthSummary.activeMedications} Active</p>
                <div className="mt-2 space-y-1">
                  {activeMeds.map((med) => (
                    <p key={med.id} className="text-sm text-muted-foreground">
                      {med.name} {med.dosage}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Emergency Contact</p>
                <p className="font-semibold">{patient.emergencyContact.name}</p>
                <p className="text-sm text-muted-foreground">{patient.emergencyContact.phone}</p>
              </div>

              <p className="text-xs text-muted-foreground">
                Last updated: {formatDate('2026-08-14')}
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white flex-1" onClick={() => setShowEmergency(true)}>
            <Siren className="h-5 w-5" />
            Show Emergency Card
          </Button>
          <Button size="lg" variant="outline" className="flex-1">
            <Share2 className="h-5 w-5" />
            Share Emergency Information
          </Button>
        </div>

        <p className="text-xs text-muted-foreground mt-4 text-center">
          Demo interface. Verify medical information with a healthcare professional.
        </p>
      </motion.div>
    </div>
  )
}
