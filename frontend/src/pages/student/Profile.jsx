import { useEffect, useState } from "react";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Book,
  Award,
  Home,
  Users,
  GraduationCap
} from "lucide-react";
import { getStudentProfile } from "../../services/studentService";
import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import LoadingState from "../../components/LoadingState";
import Badge from "../../components/Badge";

export default function StudentProfile() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStudentProfile().then((data) => {
      setStudent(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div className="space-y-6">
      <PageHeader 
        title="My Profile" 
        subtitle="Your university information and details"
      />

      {/* Profile Header Card */}
      <Card className="p-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-4xl font-bold text-white">
            {student.full_name.split(" ").map(n => n[0]).join("")}
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-2xl font-bold text-slate-800">{student.full_name}</h2>
            <p className="text-slate-500">{student.department}</p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <Badge variant="primary">Year {student.year}</Badge>
              <Badge variant="default">Semester {student.semester}</Badge>
              <Badge variant="success">Active</Badge>
            </div>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-indigo-600">{student.cgpa}</p>
            <p className="text-sm text-slate-500">CGPA</p>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Personal Information */}
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">
            <User className="h-5 w-5 text-indigo-600" />
            Personal Information
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-500">Student ID</p>
              <p className="font-medium text-slate-800">{student.id}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Date of Birth</p>
              <p className="font-medium text-slate-800">
                {new Date(student.dob).toLocaleDateString("en-US", { 
                  year: "numeric", 
                  month: "long", 
                  day: "numeric" 
                })}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Gender</p>
              <p className="font-medium text-slate-800">{student.gender}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Blood Group</p>
              <p className="font-medium text-slate-800">{student.blood_group}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Address</p>
              <p className="font-medium text-slate-800">{student.address}</p>
            </div>
          </div>
        </Card>

        {/* Contact Information */}
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">
            <Mail className="h-5 w-5 text-indigo-600" />
            Contact Information
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-500">University Email</p>
              <p className="font-medium text-slate-800">{student.email}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Phone Number</p>
              <p className="font-medium text-slate-800">{student.phone}</p>
            </div>
            <div className="pt-4 border-t border-slate-100">
              <p className="text-sm font-medium text-slate-700 mb-3">Parent/Guardian</p>
              <div className="space-y-2">
                <div>
                  <p className="text-sm text-slate-500">Name</p>
                  <p className="font-medium text-slate-800">{student.parent_name}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Contact</p>
                  <p className="font-medium text-slate-800">{student.parent_phone}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Academic Information */}
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">
            <GraduationCap className="h-5 w-5 text-indigo-600" />
            Academic Information
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-500">Department</p>
              <p className="font-medium text-slate-800">{student.department}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Year / Semester</p>
              <p className="font-medium text-slate-800">Year {student.year} • Semester {student.semester}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Section</p>
              <p className="font-medium text-slate-800">Section {student.section}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Batch</p>
              <p className="font-medium text-slate-800">{student.batch}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Admission Date</p>
              <p className="font-medium text-slate-800">
                {new Date(student.admission_date).toLocaleDateString("en-US", { 
                  year: "numeric", 
                  month: "long", 
                  day: "numeric" 
                })}
              </p>
            </div>
          </div>
        </Card>

        {/* Hostel Information */}
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">
            <Home className="h-5 w-5 text-indigo-600" />
            Hostel Information
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-500">Block & Room</p>
              <p className="text-2xl font-bold text-slate-800">
                {student.hostel.block}-{student.hostel.room}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-slate-500">Floor</p>
                <p className="font-medium text-slate-800">{student.hostel.floor}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Bed</p>
                <p className="font-medium text-slate-800">{student.hostel.bed}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-slate-500">Allocation Date</p>
              <p className="font-medium text-slate-800">
                {new Date(student.hostel.allocation_date).toLocaleDateString("en-US", { 
                  year: "numeric", 
                  month: "long", 
                  day: "numeric" 
                })}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Allocated for</p>
              <p className="font-medium text-slate-800">{student.hostel.semester_allocated}</p>
            </div>
            <div className="rounded-lg bg-amber-50 border border-amber-100 p-3">
              <p className="text-xs text-amber-800">
                <strong>Note:</strong> Room allocation is for the entire semester. Room changes between semesters can be requested through the hostel office.
              </p>
            </div>
          </div>
        </Card>

        {/* Academic Performance */}
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">
            <Award className="h-5 w-5 text-indigo-600" />
            Performance Overview
          </h3>
          <div className="space-y-4">
            <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 p-6">
              <p className="text-sm text-slate-600 mb-2">Current CGPA</p>
              <p className="text-4xl font-bold text-indigo-600">{student.cgpa}</p>
              <p className="text-xs text-slate-500 mt-2">Out of 10.0</p>
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-2">Overall Attendance</p>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600"
                      style={{ width: `${student.attendance.overall}%` }}
                    ></div>
                  </div>
                </div>
                <span className="text-lg font-bold text-emerald-600">
                  {student.attendance.overall}%
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {student.attendance.classes_attended} / {student.attendance.total_classes} classes attended
              </p>
            </div>
          </div>
        </Card>

        {/* Quick Stats */}
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">
            <Book className="h-5 w-5 text-indigo-600" />
            Quick Statistics
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-indigo-600">{student.active_complaints}</p>
              <p className="text-xs text-slate-500 mt-1">Active Complaints</p>
            </div>
            <div className="rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-emerald-600">{student.pending_laundry}</p>
              <p className="text-xs text-slate-500 mt-1">Pending Laundry</p>
            </div>
            <div className="rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-cyan-600">{student.semester}</p>
              <p className="text-xs text-slate-500 mt-1">Current Semester</p>
            </div>
            <div className="rounded-xl border border-slate-100 p-4 text-center">
              <p className="text-2xl font-bold text-purple-600">{student.year}</p>
              <p className="text-xs text-slate-500 mt-1">Academic Year</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
