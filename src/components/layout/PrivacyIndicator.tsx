import { useState } from 'react'
import { Lock, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'

const privacyPoints = [
  'You choose what to share.',
  'You choose who can access it.',
  'You choose how long access lasts.',
  'You can revoke access.',
  'You can see access history.',
]

export function PrivacyIndicator() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-30 flex items-center gap-2 rounded-full bg-white border border-border shadow-lg px-4 py-2.5 text-sm font-medium text-foreground hover:shadow-xl transition-shadow cursor-pointer"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        aria-label="Privacy information"
      >
        <Lock className="h-4 w-4 text-primary" />
        <span className="hidden sm:inline">You are in control of your health record.</span>
        <span className="sm:hidden">Your privacy</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="relative z-50 w-full max-w-md bg-white rounded-xl shadow-xl border border-border p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-light">
                    <Lock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold">Your Privacy</h2>
                    <p className="text-sm text-muted-foreground">Patient-controlled sharing</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close">
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <ul className="space-y-3">
                {privacyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">
                Permission-based access · Access expires automatically · Demo interface only
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
