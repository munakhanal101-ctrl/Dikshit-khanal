import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface RecordSectionProps {
  title: string
  viewAllHref?: string
  onAdd?: () => void
  children: ReactNode
  empty?: boolean
  emptyMessage?: string
}

export function RecordSection({
  title,
  viewAllHref,
  onAdd,
  children,
  empty,
  emptyMessage = 'No records yet.',
}: RecordSectionProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
        <div className="flex items-center gap-2">
          {viewAllHref && (
            <Link to={viewAllHref}>
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          )}
          {onAdd !== undefined && (
            <Button variant="outline" size="sm" onClick={onAdd}>
              <Plus className="h-3.5 w-3.5" />
              Add Record
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {empty ? (
          <p className="text-sm text-muted-foreground py-4 text-center">{emptyMessage}</p>
        ) : (
          children
        )}
      </CardContent>
    </Card>
  )
}
