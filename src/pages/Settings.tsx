import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Phone, Shield, Bell, Lock, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/shared/PageHeader'
import { patient } from '@/data/mockData'
import { formatDate } from '@/utils/formatDate'

const connectedProviders = [
  { name: 'CityCare Clinic', status: 'connected', date: '2025-06-15' },
  { name: 'Metro Hospital', status: 'connected', date: '2024-11-20' },
  { name: 'HealthLab Diagnostics', status: 'pending', date: '2026-07-01' },
]

export default function Settings() {
  const [privacySettings, setPrivacySettings] = useState({
    confirmBeforeSharing: true,
    notifyOnAccess: true,
    allowEmergencyAccess: true,
  })

  const [notifications, setNotifications] = useState({
    accessAlerts: true,
    recordUpdates: true,
    appointmentReminders: false,
    shareConfirmations: true,
  })

  return (
    <div>
      <PageHeader
        title="Profile & Settings"
        subtitle="Manage your personal information and privacy preferences."
        badge={<Badge variant="secondary">Demo Patient</Badge>}
      />

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <User className="h-5 w-5 text-primary" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label>Full Name</Label>
                  <Input defaultValue={patient.name} className="mt-1.5" />
                </div>
                <div>
                  <Label>Date of Birth</Label>
                  <Input defaultValue={formatDate(patient.dateOfBirth)} className="mt-1.5" />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input defaultValue={patient.email} className="mt-1.5" />
                </div>
                <div>
                  <Label>Phone</Label>
                  <Input defaultValue={patient.phone} className="mt-1.5" />
                </div>
                <div>
                  <Label>Blood Type</Label>
                  <Input defaultValue={patient.bloodType} className="mt-1.5" />
                </div>
              </div>
              <Button size="sm">Save Changes</Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Emergency Contact */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Phone className="h-5 w-5 text-primary" />
                Emergency Contact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Contact Name</Label>
                <Input defaultValue={patient.emergencyContact.name} className="mt-1.5" />
              </div>
              <div>
                <Label>Relationship</Label>
                <Input defaultValue={patient.emergencyContact.relationship} className="mt-1.5" />
              </div>
              <div>
                <Label>Phone Number</Label>
                <Input defaultValue={patient.emergencyContact.phone} className="mt-1.5" />
              </div>
              <Button size="sm">Save Changes</Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Privacy Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Shield className="h-5 w-5 text-primary" />
                Privacy Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {[
                { key: 'confirmBeforeSharing' as const, label: 'Require confirmation before sharing', desc: 'Ask for confirmation each time you share' },
                { key: 'notifyOnAccess' as const, label: 'Notify me when my record is accessed', desc: 'Get alerts when providers view your data' },
                { key: 'allowEmergencyAccess' as const, label: 'Allow emergency access', desc: 'Let emergency services view critical info' },
              ].map((setting) => (
                <div key={setting.key} className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium">{setting.label}</p>
                    <p className="text-xs text-muted-foreground">{setting.desc}</p>
                  </div>
                  <Switch
                    checked={privacySettings[setting.key]}
                    onCheckedChange={(checked) =>
                      setPrivacySettings((prev) => ({ ...prev, [setting.key]: checked }))
                    }
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Notification Preferences */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Bell className="h-5 w-5 text-primary" />
                Notification Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {[
                { key: 'accessAlerts' as const, label: 'Access alerts', desc: 'When someone views your records' },
                { key: 'recordUpdates' as const, label: 'Record updates', desc: 'When new records are added' },
                { key: 'appointmentReminders' as const, label: 'Appointment reminders', desc: 'Upcoming health appointments' },
                { key: 'shareConfirmations' as const, label: 'Share confirmations', desc: 'When sharing is completed' },
              ].map((setting) => (
                <div key={setting.key} className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium">{setting.label}</p>
                    <p className="text-xs text-muted-foreground">{setting.desc}</p>
                  </div>
                  <Switch
                    checked={notifications[setting.key]}
                    onCheckedChange={(checked) =>
                      setNotifications((prev) => ({ ...prev, [setting.key]: checked }))
                    }
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Security */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Lock className="h-5 w-5 text-primary" />
                Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-muted/50">
                <p className="text-sm font-medium mb-1">Permission-based access</p>
                <p className="text-xs text-muted-foreground">
                  HealthPass uses patient-controlled sharing. Access expires automatically and can be revoked at any time.
                </p>
              </div>
              <Button variant="outline" size="sm" className="w-full">Change Password</Button>
              <Button variant="outline" size="sm" className="w-full">Two-Factor Authentication</Button>
              <p className="text-xs text-muted-foreground">Demo interface — security features are simulated.</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Connected Providers */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Building2 className="h-5 w-5 text-primary" />
                Connected Providers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {connectedProviders.map((provider) => (
                  <div key={provider.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <p className="text-sm font-medium">{provider.name}</p>
                      <p className="text-xs text-muted-foreground">Since {formatDate(provider.date)}</p>
                    </div>
                    <Badge variant={provider.status === 'connected' ? 'success' : 'warning'}>
                      {provider.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
