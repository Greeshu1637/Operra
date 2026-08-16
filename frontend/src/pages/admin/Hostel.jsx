import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import StatCard from "../../components/StatCard";
import { Building2, Users, AlertCircle } from "lucide-react";

export default function AdminHostel() {
  return (
    <div>
      <PageHeader title="Hostel Overview" subtitle="Monitor hostel operations" />

      <div className="mb-8 grid gap-6 sm:grid-cols-3">
        <StatCard title="Total Rooms" value="120" icon={Building2} color="indigo" />
        <StatCard title="Occupied" value="110" icon={Users} color="cyan" />
        <StatCard title="Issues" value="8" icon={AlertCircle} color="orange" />
      </div>

      <Card className="p-6">
        <h3 className="mb-4 text-lg font-semibold text-slate-800">Hostel Blocks</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {["A", "B", "C", "D"].map((block) => (
            <div key={block} className="rounded-xl border border-slate-200 p-4 text-center">
              <h4 className="mb-2 text-2xl font-bold text-indigo-600">Block {block}</h4>
              <p className="text-sm text-slate-600">30 Rooms</p>
              <p className="text-sm text-slate-600">28 Occupied</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
