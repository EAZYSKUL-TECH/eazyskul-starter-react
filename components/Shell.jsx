/*
============================================================
 components/Shell.jsx — App Shell Layout (YOU BUILD THIS)
============================================================

 TODO: Build the app shell that wraps every page.

 This is the MAIN LAYOUT COMPONENT that provides:
 1. A sidebar (hidden on mobile, toggleable)
 2. A header with mobile menu button
 3. A main content area
 4. A footer
 5. Responsive sidebar behavior (overlay on mobile, fixed on desktop)
 6. Dark mode awareness

 💡 PROPS: Receives 'children' (the page content)

 💡 REFERENCE: Look at the reference solution for a complete implementation.
============================================================
*/

// TODO: Import useState from react
// import { useState } from "react";

// TODO: Import Header, Sidebar, Footer
// import Header from "./Header";
// import Sidebar from "./Sidebar";
// import Footer from "./Footer";

// TODO: Create the Shell component
// It should use useState to track sidebar open/close state
//
// Example structure:
// export default function Shell({ children }) {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//
//   return (
//     <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-900">
//       <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
//       <div className="flex flex-1 flex-col overflow-hidden">
//         <Header onMenuClick={() => setSidebarOpen(true)} />
//         <main className="flex-1 overflow-y-auto p-6">
//           {children}
//         </main>
//         <Footer />
//       </div>
//     </div>
//   );
// }
