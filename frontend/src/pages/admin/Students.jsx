import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Input from "../../components/Input";
import { Search } from "lucide-react";

export default function AdminStudents() {
  return (
    <div>
      <PageHeader title="Student Management" subtitle="View and manage all students" />

      <Card className="mb-6 p-6">
        <div className="flex gap-4">
          <Input icon={Search} placeholder="Search by name, ID, or email..." className="flex-1" />
          <button className="rounded-xl bg-indigo-600 px-6 py-2.5 font-medium text-white hover:bg-indigo-700">
            Search
          </button>
        </div>
      </Card>

      <Card className="p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-slate-200">
              <tr className="text-left">
                <th className="pb-3 font-semibold text-slate-700">Student ID</th>
                <th className="pb-3 font-semibold text-slate-700">Name</th>
                <th className="pb-3 font-semibold text-slate-700">Email</th>
                <th className="pb-3 font-semibold text-slate-700">Room</th>
                <th className="pb-3 font-semibold text-slate-700">Semester</th>
                <th className="pb-3 font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td colSpan="6" className="py-8 text-center text-slate-500">
                  Student data will be loaded from database
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
