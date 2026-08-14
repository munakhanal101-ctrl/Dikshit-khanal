import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Card, CardContent } from '@/components/ui/card'

const healthActivityData = [
  { month: 'Mar', visits: 1, labs: 0, records: 2 },
  { month: 'Apr', visits: 0, labs: 1, records: 1 },
  { month: 'May', visits: 1, labs: 1, records: 3 },
  { month: 'Jun', visits: 2, labs: 2, records: 4 },
  { month: 'Jul', visits: 1, labs: 2, records: 5 },
  { month: 'Aug', visits: 1, labs: 0, records: 3 },
]

export function HealthActivityChart() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-lg font-semibold mb-1">Health Activity</h2>
        <p className="text-sm text-muted-foreground mb-6">Records and visits over the past 6 months</p>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={healthActivityData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRecords" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#0d9488" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="records"
                stroke="#0d9488"
                strokeWidth={2}
                fill="url(#colorRecords)"
                name="Records"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
