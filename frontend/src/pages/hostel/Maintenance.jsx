import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Badge from "../../components/Badge";

export default function HostelMaintenance() {
  const mockTasks = [
    { id: "MNT001", room: "A-302", issue: "Ceiling fan not working", status: "In Progress", priority: "High" },
    { id: "MNT002", room: "B-201", issue: "Water tap leaking", status: "Assigned", priority: "Medium" },
    { id: "MNT003", room: "A-105", issue: "Door lock broken", status: "Pending", priority: "High" },
  ];

  const statusColors = {
    Pending: "default",
    Assigned: "primary",
    "In Progress": "warning",
    Completed: "success",
  };

  return (
    <div>
      <PageHeader title="Maintenance Tracking" subtitle="Monitor hostel maintenance requests" />

      <div className="space-y-4">
        {mockTasks.map((task) => (
          <Card key={task.id} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="mb-2 flex items-center gap-3">
                  <h3 className="font-semibold text-slate-800">{task.issue}</h3>
                  <Badge variant={statusColors[task.status]}>{task.status}</Badge>
                  <Badge variant={task.priority === "High" ? "danger" : "warning"}>{task.priority}</Badge>
                </div>
                <div className="flex gap-6 text-sm text-slate-600">
                  <p>
                    <span className="font-medium">ID:</span> {task.id}
                  </p>
                  <p>
                    <span className="font-medium">Room:</span> {task.room}
                  </p>
                </div>
              </div>
              <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
                View Details
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
