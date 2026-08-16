import { useEffect, useState } from "react";
import { getRooms } from "../../services/hostelService";
import PageHeader from "../../components/PageHeader";
import Card from "../../components/Card";
import Badge from "../../components/Badge";
import LoadingState from "../../components/LoadingState";

export default function HostelRooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRooms().then((res) => {
      setRooms(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingState />;

  const statusColors = {
    Occupied: "success",
    Partial: "warning",
    Vacant: "default",
  };

  return (
    <div>
      <PageHeader title="Room Management" subtitle="View and manage hostel rooms" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room) => (
          <Card key={room.id} hover className="p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-800">Room {room.room}</h3>
              <Badge variant={statusColors[room.status]}>{room.status}</Badge>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Block</span>
                <span className="font-medium text-slate-800">{room.block}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Capacity</span>
                <span className="font-medium text-slate-800">{room.capacity}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Occupied</span>
                <span className="font-medium text-slate-800">{room.occupied}</span>
              </div>
              {room.students.length > 0 && (
                <div className="mt-3 border-t border-slate-100 pt-2">
                  <p className="mb-1 text-xs text-slate-500">Students:</p>
                  {room.students.map((studentId, idx) => (
                    <p key={idx} className="text-xs text-slate-700">{studentId}</p>
                  ))}
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
