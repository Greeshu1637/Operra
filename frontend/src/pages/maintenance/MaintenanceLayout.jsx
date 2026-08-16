import { Home, ListTodo, History } from "lucide-react";
import AppLayout from "../../layouts/AppLayout";

const navigation = [
  { label: "Dashboard", path: "/maintenance/dashboard", icon: Home },
  { label: "Tasks", path: "/maintenance/tasks", icon: ListTodo },
  { label: "History", path: "/maintenance/history", icon: History },
];

export default function MaintenanceLayout() {
  return <AppLayout navigation={navigation} userRole="Maintenance Staff" title="Maintenance" />;
}
