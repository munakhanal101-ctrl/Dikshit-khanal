import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Search,
  FileText,
  FlaskConical,
  Pill,
  Calendar,
  FolderOpen,
  Syringe,
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PageHeader } from '@/components/shared/PageHeader'
import { TimelineSkeleton } from '@/components/shared/LoadingSkeleton'
import { useLoadingState } from '@/hooks/useLoadingState'
import { timelineEvents } from '@/data/mockData'
import { formatMonthYear, formatShortDate } from '@/utils/formatDate'
import type { TimelineEvent } from '@/types'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'visit', label: 'Visits' },
  { id: 'lab', label: 'Labs' },
  { id: 'prescription', label: 'Prescriptions' },
  { id: 'medication', label: 'Medications' },
  { id: 'document', label: 'Documents' },
] as const

const typeIcons: Record<TimelineEvent['type'], typeof FileText> = {
  visit: Calendar,
  lab: FlaskConical,
  prescription: FileText,
  medication: Pill,
  document: FolderOpen,
  vaccination: Syringe,
}

export default function Timeline() {
  const [activeFilter, setActiveFilter] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const isLoading = useLoadingState(700)

  const filteredEvents = useMemo(() => {
    return timelineEvents.filter((event) => {
      const matchesFilter = activeFilter === 'all' || event.type === activeFilter
      const matchesSearch =
        !searchQuery ||
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.provider.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesFilter && matchesSearch
    })
  }, [activeFilter, searchQuery])

  const groupedEvents = useMemo(() => {
    const groups: Record<string, TimelineEvent[]> = {}
    filteredEvents.forEach((event) => {
      const month = formatMonthYear(event.date)
      if (!groups[month]) groups[month] = []
      groups[month].push(event)
    })
    return groups
  }, [filteredEvents])

  if (isLoading) {
    return (
      <div>
        <PageHeader title="Your Health Timeline" subtitle="A chronological view of your health journey." />
        <TimelineSkeleton />
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        title="Your Health Timeline"
        subtitle="A chronological view of your health journey."
      />

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search timeline..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <Button
              key={filter.id}
              variant={activeFilter === filter.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      {Object.keys(groupedEvents).length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground">No events found matching your search.</p>
        </div>
      ) : (
        <div className="space-y-12">
          {Object.entries(groupedEvents).map(([month, events], groupIndex) => (
            <motion.div
              key={month}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: groupIndex * 0.1 }}
            >
              <h2 className="text-lg font-semibold text-foreground mb-6 sticky top-16 bg-background/80 backdrop-blur-sm py-2 z-10">
                {month}
              </h2>
              <div className="relative pl-8 border-l-2 border-primary/20 space-y-8">
                {events.map((event, i) => {
                  const Icon = typeIcons[event.type]
                  return (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="relative"
                    >
                      <div className="absolute -left-[calc(2rem+5px)] top-1 h-3 w-3 rounded-full bg-primary border-2 border-white shadow-sm" />
                      <div className="bg-white rounded-xl border border-border p-5 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-light">
                              <Icon className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-foreground">{event.title}</h3>
                              <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge variant="secondary">{event.type}</Badge>
                                <span className="text-xs text-muted-foreground">{event.provider}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-sm font-medium">{formatShortDate(event.date)}</p>
                            <Button variant="ghost" size="sm" className="mt-2 text-primary">
                              View Record
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
