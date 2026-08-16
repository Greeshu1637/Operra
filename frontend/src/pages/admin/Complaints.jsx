import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Badge from "../../components/Badge";

export default function AdminComplaints() {
  const complaints = [
    { id: "CMP001", category: "Electrical", status: "In Progress", priority: "High", date: "2024-01-16" },
    { id: "CMP002", category: "Plumbing", status: "Assigned", priority: "Medium", date: "2024-01-16" },
    { id: "CMP003", category: "Food", status: "Resolved", priority: "Low", date: "2024-01-15" },
  ];

  return (
    <div>
      <PageHeader title="All Complaints" subtitle="System-wide complaint management" />

      <div className="space-y-4">
        {complaints.map((complaint) => (
          <Card key={complaint.id} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="mb-2 flex items-center gap-3">
                  <h3 className="font-semibold text-slate-800">{complaint.id}</h3>
                  <Badge>{complaint.status}</Badge>
                  <Badge variant={complaint.priority === "High" ? "danger" : "default"}>
                    {complaint.priority}
                  </Badge>
                </div>
                <div className="flex gap-6 text-sm text-slate-600">
                  <p>
                    <span className="font-medium">Category:</span> {complaint.category}
                  </p>
                  <p>
                    <span className="font-medium">Date:</span>{" "}
                    {new Date(complaint.date).toLocaleDateString()}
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
