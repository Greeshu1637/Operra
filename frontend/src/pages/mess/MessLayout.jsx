import { Home, BookOpen, Users, Trash2, TrendingUp, Brain, FileText } from "lucide-react";
import AppLayout from "../../layouts/AppLayout";

const navigation = [
  { label: "Dashboard", path: "/mess/dashboard", icon: Home },
  { label: "Menu", path: "/mess/menu", icon: BookOpen },
  { label: "Attendance", path: "/mess/attendance", icon: Users },
  { label: "Waste", path: "/mess/waste", icon: Trash2 },
  { label: "Consumption", path: "/mess/consumption", icon: TrendingUp },
  { label: "Prediction", path: "/mess/prediction", icon: Brain },
  { label: "Reports", path: "/mess/reports", icon: FileText },
];

export default function MessLayout() {
  return <AppLayout navigation={navigation} userRole="Mess Manager" title="Mess Management" />;
}
