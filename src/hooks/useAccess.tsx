import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { AccessGrant, AccessHistoryEntry } from '@/types'
import { initialAccessGrants, accessHistory as initialHistory } from '@/data/mockData'

interface AccessContextType {
  grants: AccessGrant[]
  history: AccessHistoryEntry[]
  addGrant: (grant: AccessGrant) => void
  revokeGrant: (id: string) => void
  addHistoryEntry: (entry: AccessHistoryEntry) => void
}

const AccessContext = createContext<AccessContextType | null>(null)

export function AccessProvider({ children }: { children: ReactNode }) {
  const [grants, setGrants] = useState<AccessGrant[]>(initialAccessGrants)
  const [history, setHistory] = useState<AccessHistoryEntry[]>(initialHistory)

  const addGrant = useCallback((grant: AccessGrant) => {
    setGrants((prev) => [grant, ...prev])
    setHistory((prev) => [
      {
        id: `hist-${Date.now()}`,
        actor: grant.recipientName,
        action: 'was granted access to your record',
        date: new Date().toISOString(),
        type: 'share',
      },
      ...prev,
    ])
  }, [])

  const revokeGrant = useCallback((id: string) => {
    setGrants((prev) =>
      prev.map((g) => (g.id === id ? { ...g, status: 'revoked' as const } : g))
    )
    const grant = grants.find((g) => g.id === id)
    if (grant) {
      setHistory((prev) => [
        {
          id: `hist-${Date.now()}`,
          actor: grant.recipientName,
          action: 'access revoked',
          date: new Date().toISOString(),
          type: 'revoke',
        },
        ...prev,
      ])
    }
  }, [grants])

  const addHistoryEntry = useCallback((entry: AccessHistoryEntry) => {
    setHistory((prev) => [entry, ...prev])
  }, [])

  return (
    <AccessContext.Provider value={{ grants, history, addGrant, revokeGrant, addHistoryEntry }}>
      {children}
    </AccessContext.Provider>
  )
}

export function useAccess() {
  const context = useContext(AccessContext)
  if (!context) {
    throw new Error('useAccess must be used within AccessProvider')
  }
  return context
}
