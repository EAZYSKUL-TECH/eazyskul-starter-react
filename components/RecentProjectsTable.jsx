/*
============================================================
 components/RecentProjectsTable.jsx — Recent Projects Table
============================================================

 TODO: Build the recent projects table for the dashboard.

 This component shows a table of the most recent projects.
 It should display:
 1. Table headers: Project Name, Student, Status, Due Date, Grade
 2. A row for each project
 3. Status badges with color coding
 4. Responsive behavior (horizontal scroll on mobile)
 5. Empty state when no projects exist

 💡 PROPS: Receives a 'projects' array
 💡 REFERENCE: Look at the reference solution for a complete implementation.
============================================================
*/

// TODO: Import formatDate and getStatusColor from @/lib/utils
// import { formatDate, getStatusColor } from "@/lib/utils";

// TODO: Create the RecentProjectsTable component
// It should accept 'projects' as a prop
//
// Example structure:
// <div className="card overflow-x-auto">
//   <h2 className="text-lg font-semibold mb-4">Recent Projects</h2>
//   <table className="w-full text-left text-sm">
//     <thead>
//       <tr>
//         <th>Project Name</th>
//         <th>Student</th>
//         <th>Status</th>
//         <th>Due Date</th>
//         <th>Grade</th>
//       </tr>
//     </thead>
//     <tbody>
//       {projects.map(project => (
//         <tr key={project.id}>
//           <td>{project.name}</td>
//           <td>{project.studentName}</td>
//           <td><span className={getStatusColor(project.status)}>{project.status}</span></td>
//           <td>{formatDate(project.dueDate)}</td>
//           <td>{project.grade ?? "—"}</td>
//         </tr>
//       ))}
//     </tbody>
//   </table>
// </div>
