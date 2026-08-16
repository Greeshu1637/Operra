import { useEffect, useState } from "react";
import { getMaintenanceTasks } from "../../services/maintenanceService";
import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Badge from "../../components/Badge";
import Select from "../../components/Select";
import LoadingState from "../../components/LoadingState";

export default function MaintenanceTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMaintenanceTasks().then((res) => {
      setTasks(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  const statusColors = {
    Assigned: "primary",
    "In Progress": "warning",
    Completed: "success",
  };

  const priorityColors = {
    Low: "default",
    Medium: "info",
    High: "danger",
    Urgent: "danger",
  };

  return (
    <div>
      <PageHeader title="Maintenance Tasks" subtitle="View and update your assigned work" />

      <div className="space-y-4">
        {tasks.map((task) => (
          <Card key={task.id} className="p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex-1">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-slate-800">{task.description}</h3>
                  <Badge variant={statusColors[task.status]}>{task.status}</Badge>
                  <Badge variant={priorityColors[task.priority]}>{task.priority}</Badge>
                </div>
                <div className="grid gap-2 text-sm sm:grid-cols-3">
                  <p className="text-slate-600">
                    <span className="font-medium">Task ID:</span> {task.id}
                  </p>
                  <p className="text-slate-600">
                    <span className="font-medium">Room:</span> {task.room}
                  </p>
                  <p className="text-slate-600">
                    <span className="font-medium">Category:</span> {task.category}
                  </p>
                  <p className="text-slate-600">
                    <span className="font-medium">Assigned:</span>{" "}
                    {new Date(task.assigned).toLocaleDateString()}
                  </p>
                  <p className="text-slate-600">
                    <span className="font-medium">Complaint:</span> {task.complaint}
                  </p>
                </div>
              </div>
              <div className="w-full sm:w-48">
                <Select
                  value={task.status}
                  onChange={(e) => alert(`Status updated to: ${e.target.value}`)}
                  options={[
                    { value: "Assigned", label: "Assigned" },
                    { value: "In Progress", label: "In Progress" },
                    { value: "Completed", label: "Completed" },
                  ]}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
