import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";

export default function AdminSettings() {
  return (
    <div>
      <PageHeader title="System Settings" subtitle="Configure application settings" />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">General Settings</h3>
          <div className="space-y-3">
            <button className="w-full rounded-xl border border-slate-200 p-4 text-left hover:border-indigo-300 hover:bg-indigo-50">
              <p className="font-medium text-slate-800">University Configuration</p>
              <p className="text-sm text-slate-500">Update university details and preferences</p>
            </button>
            <button className="w-full rounded-xl border border-slate-200 p-4 text-left hover:border-indigo-300 hover:bg-indigo-50">
              <p className="font-medium text-slate-800">Mess Timings</p>
              <p className="text-sm text-slate-500">Configure meal schedules</p>
            </button>
            <button className="w-full rounded-xl border border-slate-200 p-4 text-left hover:border-indigo-300 hover:bg-indigo-50">
              <p className="font-medium text-slate-800">Hostel Configuration</p>
              <p className="text-sm text-slate-500">Manage blocks and rooms</p>
            </button>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4 text-lg font-semibold text-slate-800">System Integration</h3>
          <div className="space-y-3">
            <button className="w-full rounded-xl border border-slate-200 p-4 text-left hover:border-indigo-300 hover:bg-indigo-50">
              <p className="font-medium text-slate-800">Database Connection</p>
              <p className="text-sm text-slate-500">PostgreSQL configuration</p>
            </button>
            <button className="w-full rounded-xl border border-slate-200 p-4 text-left hover:border-indigo-300 hover:bg-indigo-50">
              <p className="font-medium text-slate-800">Analytics Integration</p>
              <p className="text-sm text-slate-500">Power BI and reporting</p>
            </button>
            <button className="w-full rounded-xl border border-slate-200 p-4 text-left hover:border-indigo-300 hover:bg-indigo-50">
              <p className="font-medium text-slate-800">ML Model Configuration</p>
              <p className="text-sm text-slate-500">AI prediction settings</p>
            </button>
          </div>
        </Card>
      </div>

      <Card className="mt-6 p-6 bg-amber-50 border border-amber-200">
        <h3 className="mb-2 text-lg font-semibold text-amber-800">⚙️ Settings Panel</h3>
        <p className="text-sm text-amber-700">
          Detailed configuration options will be available here. Settings functionality coming soon.
        </p>
      </Card>
    </div>
  );
}
