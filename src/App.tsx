import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { AccessProvider } from '@/hooks/useAccess'
import Dashboard from '@/pages/Dashboard'
import HealthRecord from '@/pages/HealthRecord'
import Timeline from '@/pages/Timeline'
import Medications from '@/pages/Medications'
import Allergies from '@/pages/Allergies'
import LabReports from '@/pages/LabReports'
import Prescriptions from '@/pages/Prescriptions'
import Documents from '@/pages/Documents'
import ShareRecord from '@/pages/ShareRecord'
import AccessPrivacy from '@/pages/AccessPrivacy'
import EmergencyCard from '@/pages/EmergencyCard'
import Settings from '@/pages/Settings'

export default function App() {
  return (
    <BrowserRouter>
      <AccessProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="health-record" element={<HealthRecord />} />
            <Route path="timeline" element={<Timeline />} />
            <Route path="medications" element={<Medications />} />
            <Route path="allergies" element={<Allergies />} />
            <Route path="lab-reports" element={<LabReports />} />
            <Route path="prescriptions" element={<Prescriptions />} />
            <Route path="documents" element={<Documents />} />
            <Route path="share" element={<ShareRecord />} />
            <Route path="access" element={<AccessPrivacy />} />
            <Route path="emergency" element={<EmergencyCard />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </AccessProvider>
    </BrowserRouter>
  )
}
