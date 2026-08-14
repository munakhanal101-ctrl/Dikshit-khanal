import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  FileHeart,
  Calendar,
  Pill,
  AlertTriangle,
  FlaskConical,
  FileText,
  FolderOpen,
  Share2,
  ShieldCheck,
  Siren,
  Settings,
  X,
  Menu,
} from 'lucide-react'
import { cn } from '@/utils/cn'
import { Logo } from './Logo'
import { Button } from '@/components/ui/button'

const navItems = [
  { href: '/', label: 'Overview', icon: LayoutDashboard },
  { href: '/health-record', label: 'My Health Record', icon: FileHeart },
  { href: '/timeline', label: 'Health Timeline', icon: Calendar },
  { href: '/medications', label: 'Medications', icon: Pill },
  { href: '/allergies', label: 'Allergies', icon: AlertTriangle },
  { href: '/lab-reports', label: 'Lab Reports', icon: FlaskConical },
  { href: '/prescriptions', label: 'Prescriptions', icon: FileText },
  { href: '/documents', label: 'Documents', icon: FolderOpen },
  { href: '/share', label: 'Share Record', icon: Share2 },
  { href: '/access', label: 'Access & Privacy', icon: ShieldCheck },
  { href: '/emergency', label: 'Emergency Card', icon: Siren },
  { href: '/settings', label: 'Settings', icon: Settings },
]

interface SidebarProps {
  mobileOpen: boolean
  onMobileClose: () => void
}

export function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const location = useLocation()

  const content = (
    <>
      <div className="flex h-16 items-center justify-between px-6 border-b border-border">
        <Logo />
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMobileClose}
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </Button>
      </div>
      <nav className="flex-1 overflow-y-auto py-4 px-3" aria-label="Main navigation">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href
            const Icon = item.icon
            return (
              <li key={item.href}>
                <Link
                  to={item.href}
                  onClick={onMobileClose}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-primary-light text-primary-dark'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className={cn('h-5 w-5 shrink-0', isActive && 'text-primary')} />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
      <div className="p-4 border-t border-border">
        <div className="rounded-lg bg-secondary p-3 text-xs text-muted-foreground">
          <span className="font-medium text-primary-dark">Demo Patient</span>
          <p className="mt-1">All data is fictional for demonstration.</p>
        </div>
      </div>
    </>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-border z-30">
        {content}
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black/40" onClick={onMobileClose} aria-hidden="true" />
          <aside className="fixed inset-y-0 left-0 w-72 bg-white border-r border-border flex flex-col z-50 animate-in slide-in-from-left duration-200">
            {content}
          </aside>
        </div>
      )}
    </>
  )
}

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <Button
      variant="ghost"
      size="icon"
      className="lg:hidden"
      onClick={onClick}
      aria-label="Open menu"
    >
      <Menu className="h-5 w-5" />
    </Button>
  )
}
