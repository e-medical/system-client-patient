import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './Components/DashboardLayout.tsx';
import DashboardPage from './Pages/DashboardPage.tsx';
import AppointmentsPage from './Pages/AppointmentsPage.tsx';
import HealthReportsPage from './Pages/HealthReportsPage.tsx';
import SettingsPage from './Pages/SettingsPage.tsx';
import NotFoundpage from "./Components/NotFoundpage.tsx";
import VerificationPage from "./utils/VerificationPage.tsx";
import PrivateRoute from "./PrivateRoute.tsx";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/verify" element={<VerificationPage />} />
            <Route path="/" element={<Navigate to="/verify" replace />} />
            <Route path="/" element={<DashboardLayout />}>
                <Route path="dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
                <Route path="appointments" element={<PrivateRoute><AppointmentsPage /></PrivateRoute>} />
                <Route path="health-reports" element={<PrivateRoute><HealthReportsPage /></PrivateRoute>} />
                <Route path="settings" element={<PrivateRoute><SettingsPage /></PrivateRoute>} />
            </Route>
            <Route path="*" element={<NotFoundpage />} />
        </Routes>
    );
}
