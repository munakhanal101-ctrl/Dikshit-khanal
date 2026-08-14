import { Link } from 'react-router-dom'
import { Shield, Plus } from 'lucide-react'
import { cn } from '@/utils/cn'

export function Logo({ className, showText = true }: { className?: string; showText?: boolean }) {
  return (
    <Link to="/" className={cn('flex items-center gap-2.5', className)}>
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary shadow-sm">
        <div className="relative">
          <Shield className="h-5 w-5 text-white" strokeWidth={2} />
          <Plus className="h-2.5 w-2.5 text-white absolute -top-0.5 -right-0.5" strokeWidth={3} />
        </div>
      </div>
      {showText && (
        <div>
          <span className="text-lg font-bold text-foreground tracking-tight">HealthPass</span>
        </div>
      )}
    </Link>
  )
}
