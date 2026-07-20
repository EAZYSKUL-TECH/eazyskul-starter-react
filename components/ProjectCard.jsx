/*
============================================================
 components/ProjectCard.jsx — Individual Project Card
============================================================

 TODO: Build the project card component for the projects page.

 This component displays a single project in a card format.
 It should show:
 1. Project name (title)
 2. Student name
 3. Short description
 4. Status badge (color-coded: Active, Completed, In Review, etc.)
 5. Due date (formatted nicely)
 6. Hover effect for interactivity

 💡 PROPS: Receives a 'project' object with:
     { id, name, studentName, description, status, dueDate, grade }

 💡 REFERENCE: Look at the reference solution for a complete implementation.
============================================================
*/

// TODO: Import formatDate and getStatusColor from @/lib/utils
// import { formatDate, getStatusColor } from "@/lib/utils";

// TODO: Create the ProjectCard component
// It should accept 'project' as a prop
//
// Example structure:
// <div className="card ...">
//   <div className="flex items-start justify-between">
//     <h3>{project.name}</h3>
//     <span className={getStatusColor(project.status)}>{project.status}</span>
//   </div>
//   <p className="text-sm text-slate-600">{project.studentName}</p>
//   <p className="mt-2 text-sm">{project.description}</p>
//   <p className="mt-4 text-xs text-slate-400">
//     Due: {formatDate(project.dueDate)}
//   </p>
// </div>
