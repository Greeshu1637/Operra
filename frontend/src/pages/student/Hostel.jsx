import { useAuth } from "../../context/AuthContext";
import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Badge from "../../components/Badge";
import { Building2, Home, Calendar, Users } from "lucide-react";

export default function StudentHostel() {
  const { user } = useAuth();

  return (
    <div>
      <PageHeader title="Hostel Information" subtitle="Your accommodation details" />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">Current Accommodation</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Block</p>
                <p className="font-semibold text-slate-800">{user.block}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100 text-cyan-600">
                <Home className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Room Number</p>
                <p className="font-semibold text-slate-800">{user.room}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Semester</p>
                <p className="font-semibold text-slate-800">{user.semester}</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">Room Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Occupancy</span>
              <Badge variant="success">Active</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Room Type</span>
              <span className="text-sm font-medium text-slate-800">Double Sharing</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Floor</span>
              <span className="text-sm font-medium text-slate-800">3rd Floor</span>
            </div>
          </div>
        </Card>
      </div>

      <Card className="mt-6 p-6">
        <h3 className="mb-4 text-lg font-semibold text-slate-800">Quick Actions</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <button className="rounded-xl border border-slate-200 p-4 text-center transition hover:border-indigo-300 hover:bg-indigo-50">
            <p className="font-medium text-slate-800">Request Room Change</p>
            <p className="mt-1 text-xs text-slate-500">Coming Soon</p>
          </button>
          <button className="rounded-xl border border-slate-200 p-4 text-center transition hover:border-indigo-300 hover:bg-indigo-50">
            <p className="font-medium text-slate-800">Report Maintenance</p>
            <p className="mt-1 text-xs text-slate-500">Use Complaints</p>
          </button>
          <button className="rounded-xl border border-slate-200 p-4 text-center transition hover:border-indigo-300 hover:bg-indigo-50">
            <p className="font-medium text-slate-800">View Roommate</p>
            <p className="mt-1 text-xs text-slate-500">Coming Soon</p>
          </button>
        </div>
      </Card>
    </div>
  );
}
