import { useEffect, useState } from "react";
import { ListTodo, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { getMaintenanceDashboard } from "../../services/maintenanceService";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import LoadingState from "../../components/LoadingState";

export default function MaintenanceDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMaintenanceDashboard().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div>
      <PageHeader title="Maintenance Dashboard" subtitle="Your assigned tasks overview" />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Assigned" value={data.assigned} icon={ListTodo} color="indigo" />
        <StatCard title="In Progress" value={data.inProgress} icon={Clock} color="orange" />
        <StatCard title="Completed" value={data.completed} icon={CheckCircle} color="emerald" />
        <StatCard title="Urgent" value={data.urgent} icon={AlertTriangle} color="red" />
      </div>
    </div>
  );
}
