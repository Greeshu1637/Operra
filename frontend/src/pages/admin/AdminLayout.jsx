import { Home, Users, UserCog, Building2, Utensils, MessageSquare, BarChart3, Settings } from "lucide-react";
import AppLayout from "../../layouts/AppLayout";

const navigation = [
  { label: "Dashboard", path: "/admin/dashboard", icon: Home },
  { label: "Students", path: "/admin/students", icon: Users },
  { label: "Staff", path: "/admin/staff", icon: UserCog },
  { label: "Hostel", path: "/admin/hostel", icon: Building2 },
  { label: "Mess", path: "/admin/mess", icon: Utensils },
  { label: "Complaints", path: "/admin/complaints", icon: MessageSquare },
  { label: "Analytics", path: "/admin/analytics", icon: BarChart3 },
  { label: "Settings", path: "/admin/settings", icon: Settings },
];

export default function AdminLayout() {
  return <AppLayout navigation={navigation} userRole="Admin" title="Administration" />;
}
