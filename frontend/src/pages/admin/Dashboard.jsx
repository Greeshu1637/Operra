import { Users, Building2, Utensils, MessageSquare, TrendingUp, AlertTriangle } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import Card from "../../components/Card";

export default function AdminDashboard() {
  return (
    <div>
      <PageHeader title="Admin Dashboard" subtitle="System-wide operations overview" />

      <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Total Students" value="1,234" icon={Users} color="indigo" />
        <StatCard title="Hostel Occupancy" value="92%" icon={Building2} color="cyan" trend="up" trendValue="+5%" />
        <StatCard title="Meals Today" value="1,847" icon={Utensils} color="emerald" />
        <StatCard title="Active Complaints" value="18" icon={MessageSquare} color="orange" />
        <StatCard title="Food Waste" value="4.2%" icon={TrendingUp} color="violet" trend="down" trendValue="-1.2%" />
        <StatCard title="System Alerts" value="3" icon={AlertTriangle} color="pink" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">System Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-slate-700">Mess System</span>
              <span className="text-emerald-600 font-medium">● Operational</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-700">Hostel Management</span>
              <span className="text-emerald-600 font-medium">● Operational</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-700">Complaint System</span>
              <span className="text-emerald-600 font-medium">● Operational</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-700">Laundry Service</span>
              <span className="text-emerald-600 font-medium">● Operational</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">Recent Activity</h3>
          <div className="space-y-3 text-sm">
            <div className="rounded-lg border border-slate-100 p-3">
              <p className="font-medium text-slate-800">New complaint registered</p>
              <p className="text-slate-500">2 minutes ago</p>
            </div>
            <div className="rounded-lg border border-slate-100 p-3">
              <p className="font-medium text-slate-800">Mess menu updated</p>
              <p className="text-slate-500">1 hour ago</p>
            </div>
            <div className="rounded-lg border border-slate-100 p-3">
              <p className="font-medium text-slate-800">Maintenance task completed</p>
              <p className="text-slate-500">3 hours ago</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
