import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Badge from "../../components/Badge";
import EmptyState from "../../components/EmptyState";
import { History as HistoryIcon } from "lucide-react";

export default function MaintenanceHistory() {
  const completedTasks = [
    {
      id: "MNT005",
      description: "Fixed water heater",
      room: "A-201",
      completedDate: "2024-01-15",
      category: "Plumbing",
    },
    {
      id: "MNT004",
      description: "Replaced light bulb",
      room: "B-305",
      completedDate: "2024-01-14",
      category: "Electrical",
    },
  ];

  return (
    <div>
      <PageHeader title="Task History" subtitle="View your completed maintenance work" />

      {completedTasks.length === 0 ? (
        <Card className="p-6">
          <EmptyState
            icon={HistoryIcon}
            title="No Completed Tasks"
            description="Your completed tasks will appear here"
          />
        </Card>
      ) : (
        <div className="space-y-4">
          {completedTasks.map((task) => (
            <Card key={task.id} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="mb-2 flex items-center gap-3">
                    <h3 className="font-semibold text-slate-800">{task.description}</h3>
                    <Badge variant="success">Completed</Badge>
                  </div>
                  <div className="flex gap-6 text-sm text-slate-600">
                    <p>
                      <span className="font-medium">ID:</span> {task.id}
                    </p>
                    <p>
                      <span className="font-medium">Room:</span> {task.room}
                    </p>
                    <p>
                      <span className="font-medium">Category:</span> {task.category}
                    </p>
                    <p>
                      <span className="font-medium">Completed:</span>{" "}
                      {new Date(task.completedDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
