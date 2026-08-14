import { useState } from 'react'
import { Search, Bell } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { MobileMenuButton } from './Sidebar'
import { patient } from '@/data/mockData'

interface HeaderProps {
  onMenuClick: () => void
}

export function Header({ onMenuClick }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-border bg-white/80 backdrop-blur-md px-4 lg:px-8">
      <MobileMenuButton onClick={onMenuClick} />

      <div className="flex-1 max-w-md hidden sm:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search health records..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-muted border-transparent focus:bg-white"
            aria-label="Search health records"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary" />
        </Button>

        <div className="flex items-center gap-3 pl-2 border-l border-border">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-medium text-foreground">{patient.name}</p>
            <p className="text-xs text-muted-foreground">Demo Patient</p>
          </div>
          <div
            className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white text-sm font-semibold"
            aria-label={`Profile: ${patient.name}`}
          >
            {patient.avatar}
          </div>
        </div>
      </div>
    </header>
  )
}
