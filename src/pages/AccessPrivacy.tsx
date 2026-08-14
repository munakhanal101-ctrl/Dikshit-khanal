import { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, Clock, Share2, History, ShieldOff, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { PageHeader } from '@/components/shared/PageHeader'
import { useAccess } from '@/hooks/useAccess'
import { shareCategories, privacyFeatures } from '@/data/mockData'
import { formatRelativeTime, formatShortDate } from '@/utils/formatDate'

const featureIcons = {
  share: Share2,
  clock: Clock,
  history: History,
  shield: Shield,
}

export default function AccessPrivacy() {
  const { grants, history, revokeGrant } = useAccess()
  const [revokeTarget, setRevokeTarget] = useState<string | null>(null)
  const [revokeSuccess, setRevokeSuccess] = useState<string | null>(null)

  const activeGrants = grants.filter((g) => g.status === 'active')
  const revokedGrants = grants.filter((g) => g.status === 'revoked')

  const getCategoryLabel = (id: string) =>
    shareCategories.find((c) => c.id === id)?.label ?? id

  const handleRevoke = () => {
    if (revokeTarget) {
      revokeGrant(revokeTarget)
      setRevokeSuccess(revokeTarget)
      setRevokeTarget(null)
      setTimeout(() => setRevokeSuccess(null), 3000)
    }
  }

  const revokeTargetGrant = grants.find((g) => g.id === revokeTarget)

  return (
    <div>
      <PageHeader
        title="Who Has Access?"
        subtitle="Manage who can see your health information and for how long."
      />

      {/* Privacy by Design */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold mb-4">Privacy by Design</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {privacyFeatures.map((feature, i) => {
            const Icon = featureIcons[feature.icon]
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="h-full">
                  <CardContent className="p-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light mb-3">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-sm mb-1">{feature.title}</h3>
                    <p className="text-xs text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Active Access */}
      <h2 className="text-lg font-semibold mb-4">Active Access</h2>
      {revokeSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm"
        >
          Access revoked successfully.
        </motion.div>
      )}

      {activeGrants.length === 0 ? (
        <Card className="mb-8">
          <CardContent className="p-8 text-center">
            <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No active access grants. Share your record when you visit a provider.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4 mb-8">
          {activeGrants.map((grant, i) => (
            <motion.div
              key={grant.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card>
                <CardContent className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{grant.recipientName}</h3>
                        <Badge variant="success">Active</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{grant.recipientType}</p>
                      <div className="space-y-2 text-sm">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Access</p>
                          <div className="flex flex-wrap gap-1">
                            {grant.categories.map((cat) => (
                              <Badge key={cat} variant="secondary">{getCategoryLabel(cat)}</Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-6">
                          <div>
                            <p className="text-xs text-muted-foreground">Expires</p>
                            <p className="font-medium">{formatShortDate(grant.expiresAt)}</p>
                          </div>
                          {grant.accessCode && (
                            <div>
                              <p className="text-xs text-muted-foreground">Access Code</p>
                              <p className="font-medium font-mono">{grant.accessCode}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <Button variant="danger" size="sm" onClick={() => setRevokeTarget(grant.id)}>
                      <ShieldOff className="h-4 w-4" />
                      Revoke Access
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Revoked */}
      {revokedGrants.length > 0 && (
        <>
          <h2 className="text-lg font-semibold mb-4">Revoked Access</h2>
          <div className="space-y-3 mb-8">
            {revokedGrants.map((grant) => (
              <Card key={grant.id} className="opacity-60">
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium">{grant.recipientName}</p>
                    <p className="text-sm text-muted-foreground">{grant.recipientType}</p>
                  </div>
                  <Badge variant="danger">Revoked</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {/* Access History */}
      <h2 className="text-lg font-semibold mb-4">Access History</h2>
      <Card>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {history.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center gap-3 p-4"
              >
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  entry.type === 'revoke' ? 'bg-red-50' : 'bg-primary-light'
                }`}>
                  {entry.type === 'revoke' ? (
                    <ShieldOff className="h-4 w-4 text-danger" />
                  ) : (
                    <Eye className="h-4 w-4 text-primary" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-medium">{entry.actor}</span>{' '}
                    <span className="text-muted-foreground">{entry.action}</span>
                  </p>
                </div>
                <span className="text-xs text-muted-foreground shrink-0">
                  {formatRelativeTime(entry.date)}
                </span>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Revoke Confirmation Dialog */}
      <Dialog open={!!revokeTarget} onOpenChange={() => setRevokeTarget(null)}>
        <DialogContent onClose={() => setRevokeTarget(null)}>
          <DialogHeader>
            <DialogTitle>Revoke access?</DialogTitle>
            <DialogDescription>
              Revoke access to {revokeTargetGrant?.recipientName}? They will no longer be able to view your shared health information.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRevokeTarget(null)}>Cancel</Button>
            <Button variant="danger" onClick={handleRevoke}>Yes, Revoke Access</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
