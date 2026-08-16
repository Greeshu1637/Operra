import { useState, useEffect } from "react";
import { QrCode, CheckCircle, XCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Badge from "../../components/Badge";

export default function StudentQR() {
  const { user } = useAuth();
  const [currentMeal, setCurrentMeal] = useState("lunch");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 7 && hour < 10) setCurrentMeal("breakfast");
    else if (hour >= 12 && hour < 15) setCurrentMeal("lunch");
    else if (hour >= 16 && hour < 18) setCurrentMeal("snacks");
    else if (hour >= 19 && hour < 22) setCurrentMeal("dinner");
  }, []);

  return (
    <div>
      <PageHeader title="Meal QR Code" subtitle="Present this QR code to mess staff for verification" />

      <div className="mx-auto max-w-lg">
        <Card className="p-8 text-center">
          <div className="mb-6">
            <h2 className="mb-2 text-2xl font-bold text-slate-800">{user.full_name}</h2>
            <p className="text-sm text-slate-500">Student ID: {user.email.split("@")[0]}</p>
            <p className="text-sm text-slate-500">Room: {user.room}, Block {user.block}</p>
          </div>

          <div className="mb-6">
            <Badge variant="primary" className="text-base px-4 py-2">
              {currentMeal.toUpperCase()}
            </Badge>
          </div>

          {/* QR Code Placeholder */}
          <div className="mb-6 mx-auto w-64 h-64 rounded-xl bg-slate-50 border-2 border-dashed border-slate-300 flex items-center justify-center">
            <div className="text-center">
              <QrCode className="h-16 w-16 mx-auto mb-3 text-slate-400" />
              <p className="text-sm text-slate-500">QR Code Generation</p>
              <p className="text-xs text-slate-400 mt-1">Coming Soon</p>
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Date</span>
              <span className="font-medium text-slate-800">
                {new Date().toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Time</span>
              <span className="font-medium text-slate-800">
                {new Date().toLocaleTimeString()}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Status</span>
              <Badge variant="success">Active</Badge>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-indigo-50 p-4 text-sm text-indigo-700">
            <p className="font-medium mb-1">📱 How to Use</p>
            <p className="text-xs text-indigo-600">
              Show this QR code to mess staff before collecting your meal.
              QR verification system will be activated soon.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
