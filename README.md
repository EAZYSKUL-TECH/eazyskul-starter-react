# ⚛️ EazySkul Tech — React / Next.js Starter

> **Learn. Build. Innovate.**  
> Your mission: build a complete Next.js dashboard application from scratch.

---

## 📖 Your Task

You've been given a **skeleton project** — folders with empty component files, placeholder comments, and configuration already set up. Your job is to implement **every component, page, utility, and data layer** to create a fully functional React dashboard app.

### What You'll Build

A dashboard application for managing student projects with:

| Feature | Where | What to Build |
|---------|-------|---------------|
| Dashboard | `app/page.jsx` | Stats cards, recent projects table, welcome area |
| Analytics | `app/analytics/page.jsx` | Placeholder page with coming-soon message |
| Projects | `app/projects/page.jsx` | Project card grid with search/filter |
| Settings | `app/settings/page.jsx` | Placeholder page with coming-soon message |
| Students | `app/students/page.jsx` | Placeholder page with coming-soon message |
| Layout | `app/layout.jsx` | Root layout with Shell and ThemeProvider |
| Shell | `components/Shell.jsx` | Sidebar + Header + content + Footer wrapper |
| Sidebar | `components/Sidebar.jsx` | Navigation links with active state |
| Header | `components/Header.jsx` | App title, menu toggle, theme button |
| Footer | `components/Footer.jsx` | Copyright with dynamic year |
| Dashboard Stats | `components/DashboardStats.jsx` | Metric cards in a grid |
| Project Card | `components/ProjectCard.jsx` | Individual project display card |
| Recent Table | `components/RecentProjectsTable.jsx` | Table of recent projects |
| Utilities | `lib/utils.js` | `cn()`, `formatDate()`, `getStatusColor()` |
| Sample Data | `lib/sample-data.js` | Mock data and async fetch functions |
| Theme Context | `lib/theme-context.jsx` | Dark/light mode provider and hook |
| Global Styles | `app/globals.css` | Tailwind directives and component classes |

---

## 📁 Folder Structure

```
eazyskul-starter-react/
│
├── app/
│   ├── layout.jsx           # 🔧 Root layout — Shell + ThemeProvider
│   ├── page.jsx             # 🏠 Dashboard — stats & recent projects
│   ├── globals.css          # 🎨 Tailwind directives & custom styles
│   ├── analytics/
│   │   └── page.jsx         # 📈 Analytics — placeholder
│   ├── projects/
│   │   └── page.jsx         # 📁 Projects — card grid
│   ├── settings/
│   │   └── page.jsx         # ⚙️ Settings — placeholder
│   └── students/
│       └── page.jsx         # 👥 Students — placeholder
│
├── components/
│   ├── Shell.jsx            # 📐 Main layout wrapper
│   ├── Sidebar.jsx          # 🧭 Navigation sidebar
│   ├── Header.jsx           # 🏗️ Top header bar
│   ├── Footer.jsx           # 📋 Page footer
│   ├── DashboardStats.jsx   # 📊 Stats cards grid
│   ├── ProjectCard.jsx      # 🃏 Project display card
│   └── RecentProjectsTable.jsx # 📋 Projects table
│
├── hooks/                   # 🪝 Custom hooks (empty — add your own!)
├── lib/
│   ├── utils.js             # 🔧 Utility functions
│   ├── sample-data.js       # 📦 Mock data & fetch functions
│   └── theme-context.jsx    # 🌓 Theme provider & hook
│
├── public/                  # 🌐 Static assets (favicon, images)
│
├── package.json             # 📦 Dependencies (already configured)
├── next.config.js           # ⚙️ Next.js config (already configured)
├── tailwind.config.js       # 🎨 Tailwind config (already configured)
├── postcss.config.js        # 📐 PostCSS config (already configured)
├── .eslintrc.json           # ✅ ESLint config (already configured)
├── .gitignore               # 🙈 Git ignore (already configured)
└── README.md                # 📖 You're reading this!
```

---

## ✅ Learning Objectives

By completing this project, you will learn:

1. **React Fundamentals** — Components, props, state, hooks
2. **Next.js App Router** — File-based routing, layouts, pages
3. **Server Components** — Async data fetching, Suspense boundaries
4. **Context API** — Theme provider pattern, custom hooks
5. **Tailwind CSS** — Utility-first styling, responsive design
6. **Dark Mode** — Implementing theme toggle with localStorage persistence
7. **Data Flow** — Mock data → fetch functions → components
8. **Component Composition** — Shell wrapper, layout hierarchy

---

## 🚀 How to Run

### Prerequisites

- **Node.js 18+** installed
- A code editor (VS Code recommended)

### Setup

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Open in browser
# http://localhost:3000
```

---

## 🔨 Build Instructions

### Phase 1: Foundation

Build the utilities and data layer first — everything else depends on these.

**Step 1: `lib/utils.js`**

Implement three utility functions:

- **`cn(...classes)`** — Combine class names, filtering falsy values
  ```js
  cn("text-red", isActive && "font-bold") → "text-red font-bold"
  ```

- **`formatDate(date)`** — Format date strings for display
  ```js
  formatDate("2026-01-15") → "Jan 15, 2026"
  ```

- **`getStatusColor(status)`** — Return Tailwind classes per status
  ```js
  getStatusColor("Completed") → "bg-green-100 text-green-800 ..."
  ```

**Step 2: `lib/sample-data.js`**

Create mock data arrays and async fetch functions:

```js
const STUDENT_PROJECTS = [
  { id: 1, name: "Portfolio", studentName: "Alice", status: "Completed", ... },
  // Add 10-15 more
];
```

Implement fetch functions with simulated delays:
- `fetchDashboardStats()` — Returns summary stats
- `fetchRecentProjects()` — Returns 5 most recent
- `fetchStudentProjects()` — Returns all projects

**Step 3: `lib/theme-context.jsx`**

Create a context for dark/light mode:
- `ThemeProvider` component wrapping the app
- `useTheme()` hook returning `{ theme, toggleTheme }`
- Persist preference in `localStorage`
- Check `prefers-color-scheme` as fallback
- Toggle `dark` class on `<html>` element

**Step 4: `app/globals.css`**

Set up Tailwind and custom styles:
- Three `@tailwind` directives
- `@layer base` styles (body defaults, selection color)
- `@layer components` (`.card`, `.sidebar-link`, `.sidebar-link-active`)
- `@layer utilities` (`.scrollbar-thin`)

### Phase 2: Layout Components

**Step 5: `components/Footer.jsx`**

A simple footer with dynamic copyright year.

**Step 6: `components/Header.jsx`**

- App logo/name
- Mobile menu button (calls `onMenuClick`)
- Theme toggle button (uses `useTheme()`)

**Step 7: `components/Sidebar.jsx`**

- Navigation links with icons
- Active state highlighting using `usePathname()`
- Mobile: overlay with close button
- Desktop: fixed position (lg breakpoint)

**Step 8: `components/Shell.jsx`**

The main layout wrapper:
- Manages `sidebarOpen` state
- Composes Sidebar + Header + content + Footer
- Responsive layout (sidebar hidden on mobile)

**Step 9: `app/layout.jsx`**

Root layout that:
- Imports and includes `globals.css`
- Wraps everything in `ThemeProvider` → `Shell`
- Exports metadata (title, description)

### Phase 3: Components

**Step 10: `components/DashboardStats.jsx`**

- Receives stats as props from parent
- Renders a grid of metric cards
- Each card: icon, label, value, accent color

**Step 11: `components/RecentProjectsTable.jsx`**

- Table with columns: Name, Student, Status, Due Date, Grade
- Uses `formatDate()` and `getStatusColor()`
- Responsive: horizontal scroll on mobile

**Step 12: `components/ProjectCard.jsx`**

- Card with: name, student, description, status badge, due date
- Hover effect
- Uses `formatDate()` and `getStatusColor()`

### Phase 4: Pages

**Step 13: `app/page.jsx` — Dashboard**

- Fetches data using `fetchDashboardStats()` and `fetchRecentProjects()`
- Wraps data-dependent sections in `Suspense` boundaries
- Shows skeleton/loading fallbacks
- Renders DashboardStats and RecentProjectsTable

**Step 14: `app/projects/page.jsx` — Projects Page**

- Fetches all projects
- Card grid layout
- Search/filter bar (UI only, filtering optional)
- New Project button

**Step 15: Placeholder Pages**

- `app/analytics/page.jsx` — "Analytics coming soon"
- `app/settings/page.jsx` — "Settings coming soon"  
- `app/students/page.jsx` — "Student management coming soon"
- Each with a link back to the dashboard

---

## 🧪 What Good Looks Like

Your finished app should:

- [ ] Show a **dashboard** with stats cards and a recent projects table
- [ ] Have a **sidebar** with navigation and active page highlighting
- [ ] Support **dark mode** toggle (persisted across sessions)
- [ ] Be **fully responsive** (mobile sidebar, adaptive grid)
- [ ] Show **loading skeletons** while data "loads"
- [ ] Have **all 5 pages** working with proper routing
- [ ] Use **Tailwind CSS** consistently
- [ ] Be **well-commented** — explain your React patterns

---

## 🎯 Component Dependency Map

```
app/layout.jsx
  └─ ThemeProvider (lib/theme-context.jsx)
      └─ Shell (components/Shell.jsx)
           ├─ Sidebar (components/Sidebar.jsx)
           ├─ Header (components/Header.jsx)
           │    └─ useTheme() hook
           ├─ Pages (app/*/page.jsx)
           │    ├─ Dashboard: DashboardStats + RecentProjectsTable
           │    ├─ Projects:  ProjectCard (repeated)
           │    └─ Others: placeholder content
           └─ Footer (components/Footer.jsx)
```

---

## 📚 Resources

| Resource | What It's Good For |
|----------|-------------------|
| [React Docs](https://react.dev/) | Official React documentation |
| [Next.js Docs](https://nextjs.org/docs) | App Router, layouts, data fetching |
| [Tailwind CSS Docs](https://tailwindcss.com/docs) | Utility classes, responsive design |
| [React Context](https://react.dev/reference/react/createContext) | Context API for theme |
| [React Suspense](https://react.dev/reference/react/Suspense) | Loading states |

---

## 🔥 Challenges (Optional)

Finished early? Try these:

1. **Add a contact form page** with form validation
2. **Implement search filtering** on the projects page
3. **Add sorting** to the projects table (by name, date, grade)
4. **Create a custom hook** (e.g., `useLocalStorage`, `useDebounce`)
5. **Add animation** with Framer Motion or CSS transitions
6. **Implement error boundaries** for graceful error handling

---

*Remember: Every component you write is practice. Break things, fix them, learn from both.*

**Learn. Build. Innovate.** ⚛️🚀
