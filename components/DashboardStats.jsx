/*
============================================================
 components/DashboardStats.jsx — Dashboard Stats Cards
============================================================

 TODO: Build the dashboard statistics cards component.

 This component displays key metrics like:
 - Total projects
 - Active projects
 - Completed projects
 - Students enrolled (or other relevant stat)

 Each stat should be shown in a card with:
 - An icon or emoji
 - A label
 - The number value
 - An accent color

 💡 DATA: Receives stats as props (total, active, completed, etc.)
 💡 REFERENCE: Look at the reference solution for a complete implementation.
============================================================
*/

// TODO: Create the DashboardStats component
// It should accept a 'stats' prop with:
//   { totalProjects, activeProjects, completedProjects, totalStudents }
// 
// Render a grid of stat cards using Tailwind classes:
//   <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
//     {stats cards here}
//   </div>

// Example minimal skeleton:
// export default function DashboardStats({ stats }) {
//   return (
//     <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
//       <div className="card">
//         <p className="text-sm text-slate-500">Total Projects</p>
//         <p className="text-3xl font-bold">{stats?.totalProjects ?? 0}</p>
//       </div>
//       {/* Add more stat cards */}
//     </div>
//   );
// }
