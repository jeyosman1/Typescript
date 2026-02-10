export type Priority = "high" | "medium" | "low" | "critical";

export type EmploymentStatus = "employed" | "unemployed" | "student" | "retired" | string;

// export function setPriority(level: Priority) {
//   switch (level) {
//     case "high":
//       return 0
//     case "medium":
//       return 1
//     case "low":    
//       return 2;
//     case "critical":
//       return 3;
//     default:
//       return 0;
//   }
// }

export function updateEmploymentStatus(status: EmploymentStatus) {
  return `Employment status updated to: ${status}`;
}


const priorityOrder: Record<Priority, number> = {
  high: 0,
  medium: 1,
  low: 2,
  critical: 3,
};

export function setPriority(level: Priority): number {
  return priorityOrder[level];
}

setPriority("high");
updateEmploymentStatus("employed");
updateEmploymentStatus("unemployed");
updateEmploymentStatus("student");
updateEmploymentStatus("retired");