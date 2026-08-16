import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Badge from "../../components/Badge";

export default function AdminStaff() {
  const staff = [
    { id: 1, name: "Rajesh Kumar", role: "mess_manager", email: "rajesh@vignan.ac.in", status: "Active" },
    { id: 2, name: "Priya Sharma", role: "hostel_warden", email: "priya@vignan.ac.in", status: "Active" },
    { id: 3, name: "Vijay Reddy", role: "maintenance", email: "vijay@vignan.ac.in", status: "Active" },
  ];

  return (
    <div>
      <PageHeader title="Staff Management" subtitle="Manage staff accounts and roles" />

      <div className="space-y-4">
        {staff.map((member) => (
          <Card key={member.id} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="mb-2 flex items-center gap-3">
                  <h3 className="font-semibold text-slate-800">{member.name}</h3>
                  <Badge variant="success">{member.status}</Badge>
                  <Badge variant="primary">{member.role.replace("_", " ")}</Badge>
                </div>
                <p className="text-sm text-slate-600">{member.email}</p>
              </div>
              <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
                Manage
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
