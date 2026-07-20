/*
============================================================
 lib/sample-data.js — Sample / Mock Data (YOU BUILD THIS)
============================================================

 TODO: Create mock data and fetch functions for the app.

 This module should provide:
 1. Mock data arrays (projects, stats, students)
 2. Async fetch functions that simulate API calls
 3. Proper delays to mimic real data loading (for Suspense demo)

 Functions to export:
 1. fetchDashboardStats() — Returns summary statistics
 2. fetchRecentProjects() — Returns last 5 projects
 3. fetchStudentProjects() — Returns all projects

 💡 REFERENCE: Look at the reference solution for a complete implementation.
============================================================
*/

// TODO: Create mock data arrays

// Sample project structure:
// const STUDENT_PROJECTS = [
//   {
//     id: 1,
//     name: "Portfolio Website",
//     studentName: "Alice Johnson",
//     description: "A personal portfolio using HTML/CSS",
//     status: "Completed",
//     dueDate: "2026-06-15",
//     grade: 92,
//   },
//   // ... add more projects
// ];

// TODO: Create async fetch functions
// Each should:
// 1. Simulate a delay (100-300ms) with a Promise + setTimeout
// 2. Resolve with the appropriate subset of data
// 3. Handle potential errors or empty states

// Example:
// export async function fetchDashboardStats() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve({ totalProjects: 12, activeProjects: 5, ... });
//     }, 200);
//   });
// }

// TODO: Export all fetch functions
