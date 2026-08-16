import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import EmptyState from "../../components/EmptyState";
import { Users } from "lucide-react";

export default function HostelStudents() {
  return (
    <div>
      <PageHeader title="Student Management" subtitle="View and manage hostel residents" />

      <Card className="p-6">
        <EmptyState
          icon={Users}
          title="Student Directory Coming Soon"
          description="View student details, room assignments, and contact information"
        />
      </Card>
    </div>
  );
}
