import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Badge from "../../components/Badge";

export default function MessConsumption() {
  return (
    <div>
      <PageHeader title="Food Consumption Analytics" subtitle="Track consumption patterns and trends" />

      <div className="mb-6">
        <Badge variant="warning" className="text-sm">Demo Data</Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-6">
          <h3 className="mb-2 text-sm font-medium text-slate-500">Average Daily Consumption</h3>
          <p className="text-3xl font-bold text-indigo-600">495</p>
          <p className="mt-1 text-sm text-slate-600">students per meal</p>
        </Card>
        <Card className="p-6">
          <h3 className="mb-2 text-sm font-medium text-slate-500">Peak Meal</h3>
          <p className="text-3xl font-bold text-cyan-600">Lunch</p>
          <p className="mt-1 text-sm text-slate-600">512 avg attendance</p>
        </Card>
        <Card className="p-6">
          <h3 className="mb-2 text-sm font-medium text-slate-500">Waste Trend</h3>
          <p className="text-3xl font-bold text-emerald-600">-8%</p>
          <p className="mt-1 text-sm text-slate-600">from last week</p>
        </Card>
      </div>

      <Card className="mt-6 p-8 text-center">
        <h3 className="mb-2 text-lg font-semibold text-slate-800">Consumption Charts</h3>
        <p className="mb-6 text-slate-600">
          Detailed consumption analytics and trend visualization
        </p>
        <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-16">
          <p className="text-slate-500">📊 Charts Coming Soon</p>
          <p className="mt-2 text-sm text-slate-400">
            Meal-wise consumption trends, waste patterns, and predictions
          </p>
        </div>
      </Card>
    </div>
  );
}
