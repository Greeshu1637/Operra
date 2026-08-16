import { 
  mockStudent, 
  mockTodayMenu, 
  mockWeeklyMenu, 
  mockComplaints, 
  mockLaundryRequests, 
  mockMealAttendance,
  mockNotifications,
  mockAnnouncements
} from "./mockData";

// Student Dashboard
export async function getStudentDashboard() {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Filter complaints for this student
      const studentComplaints = mockComplaints.filter(
        c => c.student_id === mockStudent.id && c.status !== "Resolved"
      );
      
      // Filter notifications (unread first)
      const recentNotifications = mockNotifications
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);
      
      resolve({
        student: mockStudent,
        todayMenu: mockTodayMenu,
        mealAttendance: mockMealAttendance,
        complaints: studentComplaints,
        laundryPending: mockLaundryRequests.filter(l => l.status !== "Delivered" && l.student_id === mockStudent.id).length,
        notifications: recentNotifications,
        announcements: mockAnnouncements,
      });
    }, 300);
  });
}

// Mess Menu
export async function getTodayMenu() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockTodayMenu), 200);
  });
}

export async function getWeeklyMenu() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockWeeklyMenu), 200);
  });
}

// Meal History
export async function getMealHistory() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { date: "2024-01-16", breakfast: true, lunch: true, snacks: false, dinner: true },
        { date: "2024-01-15", breakfast: true, lunch: true, snacks: true, dinner: true },
        { date: "2024-01-14", breakfast: false, lunch: true, snacks: false, dinner: true },
      ]);
    }, 200);
  });
}

// Complaints
export async function getComplaints() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockComplaints), 200);
  });
}

export async function createComplaint(complaintData) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        id: "CMP" + Math.floor(Math.random() * 1000),
        ...complaintData,
      });
    }, 300);
  });
}

// Laundry
export async function getLaundryRequests() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockLaundryRequests), 200);
  });
}

export async function createLaundryRequest(requestData) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        id: "LND" + Math.floor(Math.random() * 1000),
        ...requestData,
      });
    }, 300);
  });
}

// Student Profile
export async function getStudentProfile() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockStudent), 200);
  });
}
