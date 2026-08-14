import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Check,
  Clock,
  Shield,
  Copy,
  QrCode,
  ChevronRight,
  ChevronLeft,
  Building2,
  User,
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/shared/PageHeader'
import { providers, shareCategories, MOCK_ACCESS_CODE } from '@/data/mockData'
import { useAccess } from '@/hooks/useAccess'
import type { Provider, ShareDuration } from '@/types'

const steps = ['Recipient', 'Information', 'Duration', 'Review']

const durations: { id: ShareDuration; label: string }[] = [
  { id: '1h', label: '1 hour' },
  { id: '24h', label: '24 hours' },
  { id: '7d', label: '7 days' },
  { id: '30d', label: '30 days' },
  { id: 'custom', label: 'Custom' },
]

function getExpiryDate(duration: ShareDuration): string {
  const now = new Date()
  switch (duration) {
    case '1h': now.setHours(now.getHours() + 1); break
    case '24h': now.setHours(now.getHours() + 24); break
    case '7d': now.setDate(now.getDate() + 7); break
    case '30d': now.setDate(now.getDate() + 30); break
    default: now.setHours(now.getHours() + 24)
  }
  return now.toISOString()
}

function getDurationLabel(duration: ShareDuration): string {
  return durations.find((d) => d.id === duration)?.label ?? '24 hours'
}

export default function ShareRecord() {
  const navigate = useNavigate()
  const { addGrant } = useAccess()
  const [step, setStep] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null)
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [duration, setDuration] = useState<ShareDuration>('24h')
  const [success, setSuccess] = useState(false)
  const [copied, setCopied] = useState(false)

  const filteredProviders = providers.filter(
    (p) =>
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const toggleCategory = (id: string) => {
    if (id === 'full-record') {
      if (selectedCategories.includes('full-record')) {
        setSelectedCategories([])
      } else {
        setSelectedCategories(shareCategories.map((c) => c.id))
      }
      return
    }
    setSelectedCategories((prev) => {
      const next = prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
      return next.filter((c) => c !== 'full-record')
    })
  }

  const canProceed = () => {
    switch (step) {
      case 0: return !!selectedProvider
      case 1: return selectedCategories.length > 0
      case 2: return !!duration
      case 3: return true
      default: return false
    }
  }

  const handleGenerate = () => {
    if (!selectedProvider) return
    const grant = {
      id: `access-${Date.now()}`,
      recipientId: selectedProvider.id,
      recipientName: selectedProvider.name,
      recipientType: selectedProvider.location ?? selectedProvider.type,
      categories: selectedCategories.filter((c) => c !== 'full-record'),
      grantedAt: new Date().toISOString(),
      expiresAt: getExpiryDate(duration),
      status: 'active' as const,
      accessCode: MOCK_ACCESS_CODE,
    }
    addGrant(grant)
    setSuccess(true)
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(MOCK_ACCESS_CODE)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (success) {
    return (
      <div className="max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 mx-auto mb-6">
            <Check className="h-8 w-8 text-emerald-600" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Your health record is ready to share.</h1>
          <p className="text-muted-foreground mb-8">Secure access has been generated successfully.</p>

          <Card className="mb-6">
            <CardContent className="p-8">
              <div className="flex flex-col items-center">
                <div className="bg-white border-2 border-border rounded-xl p-4 mb-6">
                  <QrCode className="h-32 w-32 text-foreground" strokeWidth={1} />
                </div>
                <p className="text-sm text-muted-foreground mb-1">Access Code</p>
                <p className="text-2xl font-bold tracking-widest text-primary mb-2">{MOCK_ACCESS_CODE}</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Expires: {getDurationLabel(duration)}
                </p>
                <Button variant="outline" onClick={handleCopy} className="mb-4">
                  <Copy className="h-4 w-4" />
                  {copied ? 'Copied!' : 'Copy Access Code'}
                </Button>
              </div>
              <div className="border-t border-border pt-4 mt-4 text-left space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Recipient</span>
                  <span className="font-medium">{selectedProvider?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Categories</span>
                  <span className="font-medium">{selectedCategories.filter((c) => c !== 'full-record').length} selected</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <p className="text-sm text-muted-foreground mb-6 flex items-center justify-center gap-2">
            <Shield className="h-4 w-4 text-primary" />
            You remain in control. You can revoke access at any time.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={() => navigate('/access')}>View Access & Privacy</Button>
            <Button variant="outline" onClick={() => { setSuccess(false); setStep(0); setSelectedProvider(null); setSelectedCategories([]) }}>
              Done
            </Button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader
        title="Share Health Information"
        subtitle="Choose exactly what you want to share and who can access it."
      />

      {/* Progress */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center flex-1">
            <div className="flex flex-col items-center flex-1">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                  i <= step ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
                }`}
              >
                {i < step ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              <span className={`text-xs mt-1 hidden sm:block ${i <= step ? 'text-primary font-medium' : 'text-muted-foreground'}`}>
                {s}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`h-0.5 flex-1 mx-2 ${i < step ? 'bg-primary' : 'bg-border'}`} />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {/* Step 1: Recipient */}
          {step === 0 && (
            <div>
              <h2 className="text-lg font-semibold mb-2">Who are you sharing with?</h2>
              <p className="text-sm text-muted-foreground mb-4">Search for a doctor, clinic, or hospital</p>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search doctor, clinic, or hospital"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <div className="space-y-2">
                {filteredProviders.map((provider) => (
                  <Card
                    key={provider.id}
                    className={`cursor-pointer transition-all ${
                      selectedProvider?.id === provider.id
                        ? 'border-primary ring-2 ring-primary/20'
                        : 'hover:border-primary/30'
                    }`}
                    onClick={() => setSelectedProvider(provider)}
                  >
                    <CardContent className="p-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-light">
                        {provider.type === 'doctor' ? (
                          <User className="h-5 w-5 text-primary" />
                        ) : (
                          <Building2 className="h-5 w-5 text-primary" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{provider.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {provider.specialty ?? provider.location}
                        </p>
                      </div>
                      {selectedProvider?.id === provider.id && (
                        <Check className="h-5 w-5 text-primary" />
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Information */}
          {step === 1 && (
            <div>
              <h2 className="text-lg font-semibold mb-2">What would you like to share?</h2>
              <p className="text-sm text-muted-foreground mb-4">Select the health information categories to share</p>
              <div className="space-y-2">
                {shareCategories.map((category) => {
                  const isSelected = selectedCategories.includes(category.id)
                  return (
                    <Card
                      key={category.id}
                      className={`cursor-pointer transition-all ${
                        isSelected ? 'border-primary ring-2 ring-primary/20 bg-primary-light/30' : 'hover:border-primary/30'
                      }`}
                      onClick={() => toggleCategory(category.id)}
                    >
                      <CardContent className="p-4 flex items-center gap-3">
                        <div
                          className={`flex h-5 w-5 items-center justify-center rounded border-2 transition-colors ${
                            isSelected ? 'bg-primary border-primary' : 'border-border'
                          }`}
                        >
                          {isSelected && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{category.label}</p>
                          <p className="text-sm text-muted-foreground">{category.description}</p>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          )}

          {/* Step 3: Duration */}
          {step === 2 && (
            <div>
              <h2 className="text-lg font-semibold mb-2">How long should they have access?</h2>
              <p className="text-sm text-muted-foreground mb-4">Access expires automatically after the selected duration</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {durations.map((d) => (
                  <Card
                    key={d.id}
                    className={`cursor-pointer transition-all ${
                      duration === d.id ? 'border-primary ring-2 ring-primary/20' : 'hover:border-primary/30'
                    }`}
                    onClick={() => setDuration(d.id)}
                  >
                    <CardContent className="p-4 flex items-center gap-3">
                      <Clock className={`h-5 w-5 ${duration === d.id ? 'text-primary' : 'text-muted-foreground'}`} />
                      <span className="font-medium">{d.label}</span>
                      {duration === d.id && <Check className="h-4 w-4 text-primary ml-auto" />}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 3 && (
            <div>
              <h2 className="text-lg font-semibold mb-4">Review your sharing permissions</h2>
              <Card>
                <CardContent className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-muted-foreground">Recipient</p>
                      <p className="font-semibold text-lg">{selectedProvider?.name}</p>
                      <p className="text-sm text-muted-foreground">{selectedProvider?.location}</p>
                    </div>
                    <Badge>Review</Badge>
                  </div>
                  <div className="border-t border-border pt-4">
                    <p className="text-sm text-muted-foreground mb-2">Shared information</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedCategories
                        .filter((c) => c !== 'full-record')
                        .map((catId) => {
                          const cat = shareCategories.find((c) => c.id === catId)
                          return cat ? (
                            <Badge key={catId} variant="default">{cat.label}</Badge>
                          ) : null
                        })}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {selectedCategories.filter((c) => c !== 'full-record').length} categories selected
                    </p>
                  </div>
                  <div className="border-t border-border pt-4">
                    <p className="text-sm text-muted-foreground">Access duration</p>
                    <p className="font-semibold">{getDurationLabel(duration)}</p>
                  </div>
                </CardContent>
              </Card>
              <div className="mt-4 p-4 rounded-lg bg-primary-light/50 flex items-start gap-3">
                <Shield className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-primary-dark">
                  Permission-based access. You can revoke this access at any time from Access & Privacy.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <Button
          variant="outline"
          onClick={() => setStep((s) => s - 1)}
          disabled={step === 0}
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </Button>
        {step < 3 ? (
          <Button onClick={() => setStep((s) => s + 1)} disabled={!canProceed()}>
            Continue
            <ChevronRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={handleGenerate}>
            <Shield className="h-4 w-4" />
            Generate Secure Access
          </Button>
        )}
      </div>
    </div>
  )
}
