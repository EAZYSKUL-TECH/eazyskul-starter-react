/*
============================================================
 components/Sidebar.jsx — Sidebar Navigation (YOU BUILD THIS)
============================================================

 TODO: Build the sidebar navigation component.

 This sidebar should:
 1. Show navigation links: Dashboard, Projects, Students, Analytics, Settings
 2. Highlight the active/current page link
 3. Be hidden on mobile (slide in from left when open)
 4. Be fixed/visible on desktop (lg breakpoint)
 5. Include the app logo at the top
 6. Have a close button on mobile
 7. Show a user avatar or placeholder at the bottom

 💡 PROPS: Receives 'open' (boolean) and 'onClose' (callback)
 💡 REFERENCE: Look at the reference solution for a complete implementation.
============================================================
*/

// TODO: Import usePathname from next/navigation and Link from next/link
// import Link from "next/link";
// import { usePathname } from "next/navigation";

// TODO: Import useTheme from @/lib/theme-context (optional, for theme-aware styling)
// import { useTheme } from "@/lib/theme-context";

// TODO: Create the Sidebar component
// It should accept 'open' and 'onClose' as props
//
// Example nav items array:
// const NAV_ITEMS = [
//   { label: "Dashboard", href: "/", icon: "📊" },
//   { label: "Projects", href: "/projects", icon: "📁" },
//   { label: "Students", href: "/students", icon: "👥" },
//   { label: "Analytics", href: "/analytics", icon: "📈" },
//   { label: "Settings", href: "/settings", icon: "⚙️" },
// ];
//
// Example structure:
// <aside className={sidebarClasses}>
//   <div className="logo-area">EazySkul Tech</div>
//   <nav>
//     {NAV_ITEMS.map(item => (
//       <Link key={item.href} href={item.href}
//         className={pathname === item.href ? "sidebar-link-active" : "sidebar-link"}>
//         {item.icon} {item.label}
//       </Link>
//     ))}
//   </nav>
// </aside>
