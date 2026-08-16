import { Home, Building2, Users, MessageSquare, Wrench } from "lucide-react";
import AppLayout from "../../layouts/AppLayout";

const navigation = [
  { label: "Dashboard", path: "/hostel/dashboard", icon: Home },
  { label: "Rooms", path: "/hostel/rooms", icon: Building2 },
  { label: "Students", path: "/hostel/students", icon: Users },
  { label: "Complaints", path: "/hostel/complaints", icon: MessageSquare },
  { label: "Maintenance", path: "/hostel/maintenance", icon: Wrench },
];

export default function HostelLayout() {
  return <AppLayout navigation={navigation} userRole="Hostel Warden" title="Hostel Management" />;
}
