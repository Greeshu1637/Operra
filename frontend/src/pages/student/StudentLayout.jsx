import { Home, Utensils, QrCode, MessageSquare, Building2, Shirt, User } from "lucide-react";
import AppLayout from "../../layouts/AppLayout";

const navigation = [
  { label: "Dashboard", path: "/student/dashboard", icon: Home },
  { label: "Mess", path: "/student/mess", icon: Utensils },
  { label: "Meal QR", path: "/student/qr", icon: QrCode },
  { label: "Complaints", path: "/student/complaints", icon: MessageSquare },
  { label: "Hostel", path: "/student/hostel", icon: Building2 },
  { label: "Laundry", path: "/student/laundry", icon: Shirt },
  { label: "Profile", path: "/student/profile", icon: User },
];

export default function StudentLayout() {
  return <AppLayout navigation={navigation} userRole="Student" title="Student Portal" />;
}
