import { mockRooms, mockComplaints } from "./mockData";

// Hostel Dashboard
export async function getHostelDashboard() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const totalRooms = mockRooms.length;
      const occupied = mockRooms.filter(r => r.status === "Occupied").length;
      const vacant = mockRooms.filter(r => r.status === "Vacant").length;
      const complaints = mockComplaints.filter(c => c.status !== "Resolved").length;

      resolve({
        totalRooms,
        occupied,
        vacant,
        activeComplaints: complaints,
        occupancyRate: ((occupied / totalRooms) * 100).toFixed(1),
      });
    }, 300);
  });
}

// Room Management
export async function getRooms() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockRooms), 200);
  });
}

export async function getRoomDetails(roomId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const room = mockRooms.find(r => r.id === roomId);
      resolve(room || null);
    }, 200);
  });
}

// Hostel Complaints
export async function getHostelComplaints() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockComplaints), 200);
  });
}

export async function updateComplaintStatus(complaintId, status) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: "Complaint updated successfully" });
    }, 300);
  });
}
