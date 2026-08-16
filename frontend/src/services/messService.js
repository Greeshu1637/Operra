import { 
  mockMessStats, 
  mockTodayMenu, 
  mockMealAttendance, 
  mockAnalytics,
  mockMessFeedback,
  mockWeeklyMenu
} from "./mockData";

// Mess Dashboard
export async function getMessDashboard() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        stats: mockMessStats,
        todayMenu: mockTodayMenu,
        attendance: mockMealAttendance,
        recentFeedback: mockMessFeedback.slice(0, 5),
        weeklyTrend: mockAnalytics.mealTrend,
      });
    }, 300);
  });
}

// Menu Management
export async function getMenuForEdit() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockTodayMenu), 200);
  });
}

export async function updateMenu(menuData) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: "Menu updated successfully" });
    }, 300);
  });
}

// Meal Attendance
export async function getMealAttendance() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockMealAttendance), 200);
  });
}

// Food Production
export async function getFoodProduction() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        cooked: 120,
        served: 105,
        remaining: 15,
        wasted: 5,
        expectedConsumption: 110,
      });
    }, 200);
  });
}

// Food Waste
export async function recordFoodWaste(wasteData) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: "Waste recorded successfully" });
    }, 300);
  });
}

// Analytics
export async function getMessAnalytics() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockAnalytics), 200);
  });
}

// Food Prediction (ML Placeholder)
export async function getFoodPrediction() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        available: false,
        message: "ML prediction engine coming soon",
        predictedStudents: 520,
        confidence: 0.85,
        recommendedQuantity: 115,
      });
    }, 200);
  });
}
