import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./context/AuthContext";

// Public Pages
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";

// Student Pages
import StudentLayout from "./pages/student/StudentLayout";
import StudentDashboard from "./pages/student/Dashboard";
import StudentMess from "./pages/student/Mess";
import StudentMessToday from "./pages/student/MessToday";
import StudentMessFeedback from "./pages/student/MessFeedback";
import StudentQR from "./pages/student/QR";
import StudentComplaints from "./pages/student/Complaints";
import StudentComplaintsNew from "./pages/student/ComplaintsNew";
import StudentHostel from "./pages/student/Hostel";
import StudentLaundry from "./pages/student/Laundry";
import StudentProfile from "./pages/student/Profile";

// Mess Manager Pages
import MessLayout from "./pages/mess/MessLayout";
import MessDashboard from "./pages/mess/Dashboard";
import MessMenu from "./pages/mess/Menu";
import MessAttendance from "./pages/mess/Attendance";
import MessWaste from "./pages/mess/Waste";
import MessConsumption from "./pages/mess/Consumption";
import MessPrediction from "./pages/mess/Prediction";
import MessReports from "./pages/mess/Reports";

// Hostel Warden Pages
import HostelLayout from "./pages/hostel/HostelLayout";
import HostelDashboard from "./pages/hostel/Dashboard";
import HostelRooms from "./pages/hostel/Rooms";
import HostelStudents from "./pages/hostel/Students";
import HostelComplaints from "./pages/hostel/Complaints";
import HostelMaintenance from "./pages/hostel/Maintenance";

// Maintenance Pages
import MaintenanceLayout from "./pages/maintenance/MaintenanceLayout";
import MaintenanceDashboard from "./pages/maintenance/Dashboard";
import MaintenanceTasks from "./pages/maintenance/Tasks";
import MaintenanceHistory from "./pages/maintenance/History";

// Admin Pages
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminStudents from "./pages/admin/Students";
import AdminStaff from "./pages/admin/Staff";
import AdminHostel from "./pages/admin/Hostel";
import AdminMess from "./pages/admin/Mess";
import AdminComplaints from "./pages/admin/Complaints";
import AdminAnalytics from "./pages/admin/Analytics";
import AdminSettings from "./pages/admin/Settings";

// Protected Route Component
function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Student Routes */}
          <Route
            path="/student"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <StudentLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/student/dashboard" replace />} />
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="mess" element={<StudentMess />} />
            <Route path="mess/today" element={<StudentMessToday />} />
            <Route path="mess/feedback" element={<StudentMessFeedback />} />
            <Route path="qr" element={<StudentQR />} />
            <Route path="complaints" element={<StudentComplaints />} />
            <Route path="complaints/new" element={<StudentComplaintsNew />} />
            <Route path="hostel" element={<StudentHostel />} />
            <Route path="laundry" element={<StudentLaundry />} />
            <Route path="profile" element={<StudentProfile />} />
          </Route>

          {/* Mess Manager Routes */}
          <Route
            path="/mess"
            element={
              <ProtectedRoute allowedRoles={["mess_manager", "mess_staff"]}>
                <MessLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/mess/dashboard" replace />} />
            <Route path="dashboard" element={<MessDashboard />} />
            <Route path="menu" element={<MessMenu />} />
            <Route path="attendance" element={<MessAttendance />} />
            <Route path="waste" element={<MessWaste />} />
            <Route path="consumption" element={<MessConsumption />} />
            <Route path="prediction" element={<MessPrediction />} />
            <Route path="reports" element={<MessReports />} />
          </Route>

          {/* Hostel Warden Routes */}
          <Route
            path="/hostel"
            element={
              <ProtectedRoute allowedRoles={["hostel_warden"]}>
                <HostelLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/hostel/dashboard" replace />} />
            <Route path="dashboard" element={<HostelDashboard />} />
            <Route path="rooms" element={<HostelRooms />} />
            <Route path="students" element={<HostelStudents />} />
            <Route path="complaints" element={<HostelComplaints />} />
            <Route path="maintenance" element={<HostelMaintenance />} />
          </Route>

          {/* Maintenance Routes */}
          <Route
            path="/maintenance"
            element={
              <ProtectedRoute allowedRoles={["maintenance"]}>
                <MaintenanceLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/maintenance/dashboard" replace />} />
            <Route path="dashboard" element={<MaintenanceDashboard />} />
            <Route path="tasks" element={<MaintenanceTasks />} />
            <Route path="history" element={<MaintenanceHistory />} />
          </Route>

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="students" element={<AdminStudents />} />
            <Route path="staff" element={<AdminStaff />} />
            <Route path="hostel" element={<AdminHostel />} />
            <Route path="mess" element={<AdminMess />} />
            <Route path="complaints" element={<AdminComplaints />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
