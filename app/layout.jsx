/*
============================================================
 app/layout.jsx — Root Layout (YOU BUILD THIS)
============================================================

 TODO: Create the root layout for the Next.js app.

 This is a SERVER COMPONENT that should:
 1. Import globals.css
 2. Wrap children in <html> and <body> tags
 3. Include metadata (title and description)
 4. Wrap the page content with the Shell component
 5. Include the ThemeProvider for dark mode support

 💡 STRUCTURE:
   import "./globals.css";
   import ThemeProvider from "@/lib/theme-context";
   import Shell from "@/components/Shell";

   export const metadata = {
     title: "EazySkul Tech",
     description: "...",
   };

   export default function RootLayout({ children }) {
     return (
       <html lang="en" suppressHydrationWarning>
         <body>
           <ThemeProvider>
             <Shell>{children}</Shell>
           </ThemeProvider>
         </body>
       </html>
     );
   }

 💡 REFERENCE: Look at the reference solution for the complete layout.
============================================================
*/

// TODO: Import globals.css
// import "./globals.css";

// TODO: Import ThemeProvider and Shell
// import ThemeProvider from "@/lib/theme-context";
// import Shell from "@/components/Shell";

// TODO: Add metadata export for title and description

// TODO: Export default RootLayout component that renders html → body → ThemeProvider → Shell → children
