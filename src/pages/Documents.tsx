import { useState, useMemo } from 'react'
import { Search, FileText, MoreHorizontal, Eye, Share2, FolderOpen } from 'lucide-react'
import { motion } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/PageHeader'
import { CardListSkeleton } from '@/components/shared/LoadingSkeleton'
import { EmptyState } from '@/components/shared/EmptyState'
import { useLoadingState } from '@/hooks/useLoadingState'
import { documents, documentCategories } from '@/data/mockData'
import { formatShortDate } from '@/utils/formatDate'

const typeColors: Record<string, string> = {
  lab: 'bg-blue-50 text-blue-600',
  prescription: 'bg-emerald-50 text-emerald-600',
  imaging: 'bg-purple-50 text-purple-600',
  vaccination: 'bg-teal-50 text-teal-600',
  discharge: 'bg-amber-50 text-amber-600',
  other: 'bg-slate-50 text-slate-600',
}

export default function Documents() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const isLoading = useLoadingState(700)

  const filtered = useMemo(() => {
    return documents.filter((doc) => {
      const matchesCategory = activeCategory === 'all' || doc.type === activeCategory
      const matchesSearch =
        !searchQuery ||
        doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.provider.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [searchQuery, activeCategory])

  if (isLoading) {
    return (
      <div>
        <PageHeader title="Documents" subtitle="Your digital health document vault." />
        <CardListSkeleton count={5} />
      </div>
    )
  }

  return (
    <div>
      <PageHeader title="Documents" subtitle="Your digital health document vault." />

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <Button
          variant={activeCategory === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setActiveCategory('all')}
        >
          All
        </Button>
        {documentCategories.map((cat) => (
          <Button
            key={cat.id}
            variant={activeCategory === cat.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.label}
          </Button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<FolderOpen className="h-8 w-8" />}
          title="No documents found"
          description="Your health documents will appear here when uploaded."
          actionLabel="Upload Document"
          onAction={() => {}}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${typeColors[doc.type]}`}>
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{doc.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs">{doc.type}</Badge>
                      <span className="text-xs text-muted-foreground">{formatShortDate(doc.date)}</span>
                      <span className="text-xs text-muted-foreground hidden sm:inline">· {doc.provider}</span>
                      <span className="text-xs text-muted-foreground hidden sm:inline">· {doc.size}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Button variant="ghost" size="icon" aria-label="View document">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Share document">
                      <Share2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="More options">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
