import { useQuery } from '@tanstack/react-query';
import { Car, ShoppingBag, Users, TrendingUp, Activity, AlertCircle } from 'lucide-react';
import { MetricCard } from '@/components/charts/MetricCard';
import { ActiveRidesChart } from '@/components/charts/ActiveRidesChart';
import { OrderVolumeChart } from '@/components/charts/OrderVolumeChart';
import { CityLiveMap } from '@/components/maps/CityLiveMap';
import { cityApi } from '@/core/api/city.api';

export function CityOverviewPage() {
  const { data: metrics, isLoading } = useQuery({
    queryKey: ['city-metrics'],
    queryFn: cityApi.getLiveMetrics,
    refetchInterval: 30_000,
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">City Overview</h1>
        <p className="text-sm text-gray-500 mt-1">
          Real-time operations — New Alamein City
        </p>
      </div>

      {/* Live Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Active Rides"
          value={metrics?.activeRides ?? 0}
          change={metrics?.ridesTrend ?? 0}
          icon={Car}
          color="blue"
          isLoading={isLoading}
        />
        <MetricCard
          label="Live Orders"
          value={metrics?.activeOrders ?? 0}
          change={metrics?.ordersTrend ?? 0}
          icon={ShoppingBag}
          color="amber"
          isLoading={isLoading}
        />
        <MetricCard
          label="Online Users"
          value={metrics?.onlineUsers ?? 0}
          change={metrics?.usersTrend ?? 0}
          icon={Users}
          color="green"
          isLoading={isLoading}
        />
        <MetricCard
          label="Today's Revenue"
          value={`EGP ${((metrics?.todayRevenue ?? 0) / 1000).toFixed(1)}K`}
          change={metrics?.revenueTrend ?? 0}
          icon={TrendingUp}
          color="purple"
          isLoading={isLoading}
        />
      </div>

      {/* City Live Map */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-brand-primary" />
            <h2 className="font-semibold text-gray-900">Live City Map</h2>
          </div>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-blue-500 rounded-full" />
              Active Rides
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-amber-500 rounded-full" />
              Deliveries
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-red-500 rounded-full" />
              Alerts
            </span>
          </div>
        </div>
        <div className="h-96">
          <CityLiveMap cityId="new-alamein" />
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Ride Volume (24h)</h2>
          <ActiveRidesChart />
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Order Volume (24h)</h2>
          <OrderVolumeChart />
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="w-4 h-4 text-amber-500" />
          <h2 className="font-semibold text-gray-900">City Alerts</h2>
        </div>
        <div className="text-sm text-gray-500 text-center py-8">
          No active alerts — city operations normal
        </div>
      </div>
    </div>
  );
}
