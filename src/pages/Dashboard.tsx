import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Share2,
  FileHeart,
  FolderOpen,
  Pill,
  AlertTriangle,
  FlaskConical,
  Upload,
  Eye,
  Share,
  Plus,
  ArrowRight,
  Activity,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { DashboardSkeleton } from '@/components/shared/LoadingSkeleton'
import { useLoadingState } from '@/hooks/useLoadingState'
import {
  patient,
  dashboardStats,
  healthSummary,
  recentActivities,
  recentRecords,
} from '@/data/mockData'
import { formatDate, formatTime } from '@/utils/formatDate'
import { HealthActivityChart } from '@/components/shared/HealthActivityChart'

const statCards = [
  { label: 'Health Records', value: dashboardStats.healthRecords, href: '/health-record', icon: FolderOpen, color: 'text-primary' },
  { label: 'Medications', value: `${dashboardStats.activeMedications} Active`, href: '/medications', icon: Pill, color: 'text-emerald-600' },
  { label: 'Allergies', value: `${dashboardStats.knownAllergies} Known`, href: '/allergies', icon: AlertTriangle, color: 'text-amber-600' },
  { label: 'Recent Reports', value: dashboardStats.recentReports, href: '/lab-reports', icon: FlaskConical, color: 'text-blue-600' },
]

const activityIcons = {
  upload: Upload,
  share: Share,
  view: Eye,
  add: Plus,
  revoke: Activity,
}

export default function Dashboard() {
  const isLoading = useLoadingState(600)

  if (isLoading) return <DashboardSkeleton />

  return (
    <div className="space-y-8">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-muted-foreground mb-1">Hello, {patient.name.split(' ')[0]} 👋</p>
        <Card className="bg-gradient-to-br from-primary to-primary-dark text-white border-0 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <CardContent className="p-8 relative">
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">
              Your health records follow you.
            </h1>
            <p className="text-white/80 text-sm sm:text-base mb-6 max-w-lg">
              One secure health profile for wherever life takes you.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/share">
                <Button size="lg" className="bg-white text-primary-dark hover:bg-white/90 shadow-md">
                  <Share2 className="h-4 w-4" />
                  Share Health Record
                </Button>
              </Link>
              <Link to="/health-record">
                <Button size="lg" variant="secondary" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                  <FileHeart className="h-4 w-4" />
                  View My Record
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Link to={stat.href}>
                <Card className="hover:shadow-md hover:border-primary/20 transition-all duration-200 cursor-pointer h-full">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <Icon className={`h-5 w-5 ${stat.color}`} />
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Quick Health Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4">Quick Health Summary</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Blood Type</p>
                  <p className="font-semibold text-foreground">{healthSummary.bloodType}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Last Checkup</p>
                  <p className="font-semibold text-foreground">{formatDate(healthSummary.lastCheckup)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Allergies</p>
                  <div className="flex flex-wrap gap-1">
                    {healthSummary.allergies.map((a) => (
                      <Badge key={a} variant="warning">{a}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Current Medications</p>
                  <p className="font-semibold text-foreground">{healthSummary.activeMedications} active</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-muted-foreground mb-1">Chronic Conditions</p>
                  <p className="font-semibold text-foreground">{healthSummary.chronicConditions} managed</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="h-full">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivities.map((activity) => {
                  const Icon = activityIcons[activity.type]
                  return (
                    <div key={activity.id} className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-light">
                        <Icon className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">{activity.title}</p>
                        <p className="text-xs text-muted-foreground truncate">{activity.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDate(activity.date)} · {formatTime(activity.date)}
                        </p>
                      </div>
                      <Badge variant="success" className="shrink-0">Done</Badge>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Records */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Recent Records</h2>
          <Link to="/health-record">
            <Button variant="ghost" size="sm">
              View All Records
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {recentRecords.map((record) => (
            <Card key={record.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <Badge variant="secondary" className="mb-3">{record.type}</Badge>
                <h3 className="font-semibold text-foreground mb-1">{record.title}</h3>
                <p className="text-sm text-muted-foreground">{formatDate(record.date)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Health Activity Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45 }}
      >
        <HealthActivityChart />
      </motion.div>
    </div>
  )
}
