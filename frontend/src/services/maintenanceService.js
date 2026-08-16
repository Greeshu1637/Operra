import { mockMaintenanceTasks } from "./mockData";

// Maintenance Dashboard
export async function getMaintenanceDashboard() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const assigned = mockMaintenanceTasks.filter(t => t.status === "Assigned").length;
      const inProgress = mockMaintenanceTasks.filter(t => t.status === "In Progress").length;
      const completed = mockMaintenanceTasks.filter(t => t.status === "Completed").length;

      resolve({
        assigned,
        inProgress,
        completed,
        urgent: mockMaintenanceTasks.filter(t => t.priority === "High").length,
      });
    }, 300);
  });
}

// Tasks
export async function getMaintenanceTasks() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockMaintenanceTasks), 200);
  });
}

export async function updateTaskStatus(taskId, status) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: "Task updated successfully" });
    }, 300);
  });
}

export async function getTaskDetails(taskId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const task = mockMaintenanceTasks.find(t => t.id === taskId);
      resolve(task || null);
    }, 200);
  });
}
