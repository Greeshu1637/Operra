import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { 
  Calendar, 
  Home as HomeIcon, 
  Utensils, 
  MessageSquare, 
  Shirt, 
  QrCode,
  Bell,
  TrendingUp,
  Clock,
  Award
} from "lucide-react";
import { getStudentDashboard } from "../../services/studentService";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import Card from "../../components/Card";
import LoadingState from "../../components/LoadingState";
import Badge from "../../components/Badge";

export default function StudentDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStudentDashboard().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  const currentTime = new Date().getHours();
  const greeting = currentTime < 12 ? "Good Morning" : currentTime < 18 ? "Good Afternoon" : "Good Evening";

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-br from-indigo-600 via-indigo-500 to-purple-600 p-8 text-white shadow-xl">
        <div className="relative z-10">
          <h1 className="mb-2 text-3xl font-bold">
            {greeting}, {data.student.full_name.split(" ")[0]}! 👋
          </h1>
          <p className="text-indigo-100">
            {new Date().toLocaleDateString("en-US", { 
              weekday: "long", 
              year: "numeric", 
              month: "long", 
              day: "numeric" 
            })}
          </p>
        </div>
        <div className="absolute right-0 top-0 h-full w-full opacity-10">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white"></div>
          <div className="absolute bottom-0 right-20 h-32 w-32 rounded-full bg-white"></div>
        </div>
      </div>

      {/* Student Info Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="p-5">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <HomeIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Hostel Room</p>
              <p className="text-xl font-bold text-slate-800">{data.student.hostel.block}-{data.student.hostel.room}</p>
            </div>
          </div>
          <p className="text-xs text-slate-500">Floor {data.student.hostel.floor} • {data.student.hostel.bed} Bed</p>
        </Card>

        <Card className="p-5">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-100 text-cyan-600">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Semester</p>
              <p className="text-xl font-bold text-slate-800">{data.student.semester}</p>
            </div>
          </div>
          <p className="text-xs text-slate-500">{data.student.department}</p>
        </Card>

        <Card className="p-5">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-slate-500">CGPA</p>
              <p className="text-xl font-bold text-slate-800">{data.student.cgpa}</p>
            </div>
          </div>
          <p className="text-xs text-slate-500">Year {data.student.year} • Section {data.student.section}</p>
        </Card>

        <Card className="p-5">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Attendance</p>
              <p className="text-xl font-bold text-slate-800">{data.student.attendance.overall}%</p>
            </div>
          </div>
          <p className="text-xs text-slate-500">{data.student.attendance.classes_attended}/{data.student.attendance.total_classes} Classes</p>
        </Card>
      </div>

      {/* Today's Mess Menu */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Today's Menu</h2>
            <p className="text-sm text-slate-500">{data.todayMenu.day}, {data.todayMenu.date}</p>
          </div>
          <Link 
            to="/student/mess" 
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition"
          >
            View Full Menu →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(data.todayMenu).filter(([key]) => !["date", "day"].includes(key)).map(([meal, details]) => (
            <Card key={meal} className="p-5 hover:shadow-lg transition-all duration-200">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-semibold capitalize text-slate-800">{meal}</h3>
                <Badge variant="primary" className="text-xs">{details.time}</Badge>
              </div>
              <ul className="mb-3 space-y-1 text-sm text-slate-600">
                {details.items.slice(0, 3).map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-400"></span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <div className="flex items-center gap-1 text-xs text-amber-600">
                  <span>★</span>
                  <span className="font-medium">{details.rating}</span>
                </div>
                <span className="text-xs text-slate-500">{details.calories} cal</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="mb-4 text-xl font-bold text-slate-800">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link to="/student/qr">
            <Card hover className="group p-6 transition-all duration-200">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg group-hover:scale-110 transition-transform">
                  <QrCode className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-800">Meal QR</h3>
                  <p className="text-xs text-slate-500">Verify attendance</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link to="/student/complaints/new">
            <Card hover className="group p-6 transition-all duration-200">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-lg group-hover:scale-110 transition-transform">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-800">Complaint</h3>
                  <p className="text-xs text-slate-500">Report issue</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link to="/student/laundry">
            <Card hover className="group p-6 transition-all duration-200">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg group-hover:scale-110 transition-transform">
                  <Shirt className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-800">Laundry</h3>
                  <p className="text-xs text-slate-500">Schedule pickup</p>
                </div>
              </div>
            </Card>
          </Link>

          <Link to="/student/mess/feedback">
            <Card hover className="group p-6 transition-all duration-200">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 text-white shadow-lg group-hover:scale-110 transition-transform">
                  <Utensils className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-800">Feedback</h3>
                  <p className="text-xs text-slate-500">Rate meals</p>
                </div>
              </div>
            </Card>
          </Link>
        </div>
      </div>

      {/* Activity Overview */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">
            <Clock className="h-5 w-5 text-indigo-600" />
            Recent Activity
          </h3>
          <div className="space-y-3">
            {data.notifications.slice(0, 4).map((notif) => (
              <div key={notif.id} className="flex gap-3 rounded-xl border border-slate-100 p-3 hover:bg-slate-50 transition">
                <div className={`mt-1 h-2 w-2 rounded-full ${notif.read ? 'bg-slate-300' : 'bg-indigo-600'}`}></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-800">{notif.title}</p>
                  <p className="text-xs text-slate-500">{notif.message}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {new Date(notif.date).toLocaleDateString("en-US", { 
                      month: "short", 
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit"
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <Link 
            to="/student/profile" 
            className="mt-4 block text-center text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            View All Activity
          </Link>
        </Card>

        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">
            <MessageSquare className="h-5 w-5 text-indigo-600" />
            My Complaints
          </h3>
          {data.complaints.length > 0 ? (
            <div className="space-y-3">
              {data.complaints.map((complaint) => (
                <div key={complaint.id} className="rounded-xl border border-slate-100 p-4 hover:shadow-md transition">
                  <div className="mb-2 flex items-start justify-between">
                    <div>
                      <p className="font-medium text-slate-800">{complaint.description}</p>
                      <p className="text-xs text-slate-500 mt-1">{complaint.category} • {complaint.location}</p>
                    </div>
                    <Badge 
                      variant={
                        complaint.status === "Resolved" ? "success" :
                        complaint.status === "In Progress" ? "warning" :
                        "default"
                      }
                    >
                      {complaint.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400">
                    {new Date(complaint.created).toLocaleDateString("en-US", { 
                      month: "short", 
                      day: "numeric"
                    })}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center">
              <MessageSquare className="mx-auto h-12 w-12 text-slate-300 mb-3" />
              <p className="text-sm text-slate-500">No active complaints</p>
            </div>
          )}
          <Link 
            to="/student/complaints" 
            className="mt-4 block text-center text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            View All Complaints
          </Link>
        </Card>
      </div>

      {/* Announcements */}
      {data.announcements && data.announcements.length > 0 && (
        <Card className="p-6">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">
            <Bell className="h-5 w-5 text-indigo-600" />
            Important Announcements
          </h3>
          <div className="space-y-3">
            {data.announcements.slice(0, 3).map((announcement) => (
              <div key={announcement.id} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <div className="mb-2 flex items-start justify-between">
                  <h4 className="font-semibold text-slate-800">{announcement.title}</h4>
                  <Badge variant={announcement.priority === "High" ? "error" : "default"}>
                    {announcement.type}
                  </Badge>
                </div>
                <p className="text-sm text-slate-600">{announcement.message}</p>
                <p className="mt-2 text-xs text-slate-400">
                  {new Date(announcement.date).toLocaleDateString("en-US", { 
                    month: "long", 
                    day: "numeric",
                    year: "numeric"
                  })}
                </p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
