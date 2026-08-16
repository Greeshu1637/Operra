import { useEffect, useState } from "react";
import { getHostelComplaints } from "../../services/hostelService";
import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Badge from "../../components/Badge";
import LoadingState from "../../components/LoadingState";

export default function HostelComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHostelComplaints().then((res) => {
      setComplaints(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  const statusColors = {
    Submitted: "default",
    "Under Review": "info",
    Assigned: "primary",
    "In Progress": "warning",
    Resolved: "success",
  };

  return (
    <div>
      <PageHeader title="Hostel Complaints" subtitle="Manage and track student complaints" />

      <div className="mb-6 rounded-xl bg-indigo-50 p-4 border border-indigo-100">
        <p className="text-sm font-medium text-indigo-800 mb-1">🔍 Smart Complaint Grouping</p>
        <p className="text-xs text-indigo-600">
          AI-powered duplicate detection and complaint grouping will be available soon
        </p>
      </div>

      <div className="space-y-4">
        {complaints.map((complaint) => (
          <Card key={complaint.id} className="p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex-1">
                <div className="mb-2 flex items-center gap-3">
                  <h3 className="font-semibold text-slate-800">{complaint.description}</h3>
                  <Badge variant={statusColors[complaint.status]}>{complaint.status}</Badge>
                </div>
                <div className="grid gap-2 text-sm sm:grid-cols-2">
                  <p className="text-slate-600">
                    <span className="font-medium">ID:</span> {complaint.id}
                  </p>
                  <p className="text-slate-600">
                    <span className="font-medium">Category:</span> {complaint.category}
                  </p>
                  <p className="text-slate-600">
                    <span className="font-medium">Location:</span> {complaint.location}
                  </p>
                  <p className="text-slate-600">
                    <span className="font-medium">Priority:</span> {complaint.priority}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                  Assign
                </button>
                <button className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700">
                  Update
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
