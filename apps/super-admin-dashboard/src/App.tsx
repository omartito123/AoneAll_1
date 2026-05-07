import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthGuard } from './core/auth/AuthGuard';
import { DashboardLayout } from './components/layout/DashboardLayout';

// Pages
import { LoginPage } from './modules/auth/LoginPage';
import { CityOverviewPage } from './modules/city-overview/CityOverviewPage';
import { TransportationPage } from './modules/transportation/TransportationPage';
import { RestaurantsPage } from './modules/restaurants/RestaurantsPage';
import { AnalyticsPage } from './modules/analytics/AnalyticsPage';
import { UsersPage } from './modules/users/UsersPage';
import { LogisticsPage } from './modules/logistics/LogisticsPage';
import { SettingsPage } from './modules/settings/SettingsPage';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/"
        element={
          <AuthGuard>
            <DashboardLayout />
          </AuthGuard>
        }
      >
        <Route index element={<Navigate to="/city-overview" replace />} />
        <Route path="city-overview" element={<CityOverviewPage />} />
        <Route path="transportation" element={<TransportationPage />} />
        <Route path="restaurants" element={<RestaurantsPage />} />
        <Route path="logistics" element={<LogisticsPage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
