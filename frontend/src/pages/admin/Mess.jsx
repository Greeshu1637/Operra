import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import StatCard from "../../components/StatCard";
import { Users, Utensils, TrendingDown } from "lucide-react";

export default function AdminMess() {
  return (
    <div>
      <PageHeader title="Mess Overview" subtitle="Monitor mess operations" />

      <div className="mb-8 grid gap-6 sm:grid-cols-3">
        <StatCard title="Daily Avg" value="1,850" icon={Users} color="indigo" />
        <StatCard title="Meals Today" value="487" icon={Utensils} color="cyan" />
        <StatCard title="Waste Rate" value="4.2%" icon={TrendingDown} color="emerald" />
      </div>

      <Card className="p-6">
        <h3 className="mb-4 text-lg font-semibold text-slate-800">Mess Performance</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
            <span className="text-slate-700">Food Quality Rating</span>
            <span className="font-bold text-slate-800">4.3/5.0</span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
            <span className="text-slate-700">Average Attendance</span>
            <span className="font-bold text-slate-800">89%</span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
            <span className="text-slate-700">Waste Reduction</span>
            <span className="font-bold text-emerald-600">-12% this month</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
