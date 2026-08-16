import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Badge from "../../components/Badge";

export default function AdminAnalytics() {
  return (
    <div>
      <PageHeader title="Analytics Dashboard" subtitle="System-wide analytics and insights" />

      <div className="mb-6">
        <Badge variant="warning" className="text-sm">Demo Data</Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">Meal Attendance Trend</h3>
          <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-16 text-center">
            <p className="text-slate-500">📊 Chart Visualization</p>
            <p className="mt-2 text-sm text-slate-400">Coming Soon</p>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">Food Waste Analytics</h3>
          <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-16 text-center">
            <p className="text-slate-500">📊 Chart Visualization</p>
            <p className="mt-2 text-sm text-slate-400">Coming Soon</p>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">Complaint Resolution Trend</h3>
          <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-16 text-center">
            <p className="text-slate-500">📊 Chart Visualization</p>
            <p className="mt-2 text-sm text-slate-400">Coming Soon</p>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">Hostel Occupancy</h3>
          <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-16 text-center">
            <p className="text-slate-500">📊 Chart Visualization</p>
            <p className="mt-2 text-sm text-slate-400">Coming Soon</p>
          </div>
        </Card>
      </div>

      <Card className="mt-6 p-6 bg-indigo-50 border border-indigo-100">
        <h3 className="mb-2 text-lg font-semibold text-indigo-800">📈 Live Analytics Integration</h3>
        <p className="text-sm text-indigo-700">
          Real university data analytics and Power BI integration will be connected here.
          Charts will display real-time insights from PostgreSQL database.
        </p>
      </Card>
    </div>
  );
}
