import { useEffect, useState } from "react";
import { Building2, Users, AlertCircle, Wrench } from "lucide-react";
import { getHostelDashboard } from "../../services/hostelService";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import LoadingState from "../../components/LoadingState";

export default function HostelDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHostelDashboard().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div>
      <PageHeader title="Hostel Dashboard" subtitle="Overview of hostel operations" />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Rooms" value={data.totalRooms} icon={Building2} color="indigo" />
        <StatCard title="Occupied" value={data.occupied} icon={Users} color="cyan" />
        <StatCard title="Vacant" value={data.vacant} icon={Building2} color="emerald" />
        <StatCard title="Active Complaints" value={data.activeComplaints} icon={AlertCircle} color="orange" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[20px] bg-white p-6 shadow-lg border border-slate-100">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">Occupancy Rate</h3>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="mb-2 h-4 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full bg-gradient-to-r from-indigo-600 to-purple-600" style={{ width: `${data.occupancyRate}%` }} />
              </div>
              <p className="text-sm text-slate-600">{data.occupancyRate}% of rooms occupied</p>
            </div>
            <p className="text-4xl font-bold text-indigo-600">{data.occupancyRate}%</p>
          </div>
        </div>

        <div className="rounded-[20px] bg-white p-6 shadow-lg border border-slate-100">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">Quick Stats</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Maintenance Pending</span>
              <span className="font-semibold text-orange-600">3</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Room Change Requests</span>
              <span className="font-semibold text-slate-800">2</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Total Students</span>
              <span className="font-semibold text-slate-800">{data.occupied * 2}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
