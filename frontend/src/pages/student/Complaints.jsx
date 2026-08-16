import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { getComplaints } from "../../services/studentService";
import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Button from "../../components/Button";
import Badge from "../../components/Badge";
import LoadingState from "../../components/LoadingState";
import EmptyState from "../../components/EmptyState";
import { MessageSquare } from "lucide-react";

export default function StudentComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getComplaints().then((res) => {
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
      <PageHeader
        title="My Complaints"
        subtitle="Track your reported issues"
        actions={
          <Link to="/student/complaints/new">
            <Button variant="primary" icon={Plus} size="sm">
              New Complaint
            </Button>
          </Link>
        }
      />

      {complaints.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="No Complaints"
          description="You haven't raised any complaints yet"
          action={
            <Link to="/student/complaints/new">
              <Button variant="primary">Raise Complaint</Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {complaints.map((complaint) => (
            <Card key={complaint.id} className="p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-3">
                    <h3 className="font-semibold text-slate-800">{complaint.description}</h3>
                    <Badge variant={statusColors[complaint.status]}>{complaint.status}</Badge>
                  </div>
                  <div className="space-y-1 text-sm text-slate-600">
                    <p>
                      <span className="font-medium">ID:</span> {complaint.id}
                    </p>
                    <p>
                      <span className="font-medium">Category:</span> {complaint.category}
                    </p>
                    <p>
                      <span className="font-medium">Location:</span> {complaint.location}
                    </p>
                    <p>
                      <span className="font-medium">Priority:</span> {complaint.priority}
                    </p>
                    <p>
                      <span className="font-medium">Created:</span>{" "}
                      {new Date(complaint.created).toLocaleDateString()}
                    </p>
                    {complaint.assigned && (
                      <p>
                        <span className="font-medium">Assigned to:</span> {complaint.assigned}
                      </p>
                    )}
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
