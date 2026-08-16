import { useEffect, useState } from "react";
import { QrCode } from "lucide-react";
import { getMealAttendance } from "../../services/messService";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import Card from "../../components/Card";
import LoadingState from "../../components/LoadingState";

export default function MessAttendance() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMealAttendance().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div>
      <PageHeader title="Meal Attendance" subtitle="Track student meal participation" />

      <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard title="Breakfast" value={data.breakfast} color="indigo" delay={0.1} />
        <StatCard title="Lunch" value={data.lunch} color="cyan" delay={0.2} />
        <StatCard title="Snacks" value={data.snacks} color="emerald" delay={0.3} />
        <StatCard title="Dinner" value={data.dinner} color="orange" delay={0.4} />
        <StatCard title="Total Students" value={data.total} color="violet" delay={0.5} />
      </div>

      <Card className="p-8 text-center">
        <div className="mx-auto max-w-md">
          <div className="mb-6 flex h-32 w-32 items-center justify-center rounded-full bg-indigo-100 mx-auto">
            <QrCode className="h-16 w-16 text-indigo-600" />
          </div>
          <h3 className="mb-2 text-xl font-bold text-slate-800">QR Scanner</h3>
          <p className="mb-6 text-slate-600">
            QR code scanning for meal verification will be integrated here
          </p>
          <div className="rounded-xl bg-indigo-50 p-4 text-sm text-indigo-700">
            <p className="font-medium">📱 Coming Soon</p>
            <p className="mt-1 text-xs text-indigo-600">
              Real-time QR verification system for student meal attendance
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
