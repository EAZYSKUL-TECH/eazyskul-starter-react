/*
============================================================
 lib/utils.js — Utility Functions (YOU BUILD THIS)
============================================================

 TODO: Implement utility functions used across the app.

 Functions to implement:
 1. cn(...classes) — Combine class names (filter out falsy values)
 2. formatDate(date) — Format a date string for display
 3. getStatusColor(status) — Return Tailwind classes for each status

 💡 REFERENCE: Look at the reference solution for a complete implementation.
============================================================
*/

/**
 * Combines multiple class names, filtering out falsy values.
 * 
 * @param {...(string|boolean|null|undefined)} classes - Class names to combine
 * @returns {string} Combined, trimmed class names
 * 
 * Example: cn("text-red-500", isActive && "font-bold") → "text-red-500 font-bold"
 */
// TODO: Implement cn function

/**
 * Formats a date string for display.
 * 
 * @param {string|Date} date - Date to format
 * @returns {string} Formatted date string (e.g., "Jan 15, 2026")
 * 
 * Example: formatDate("2026-01-15") → "Jan 15, 2026"
 */
// TODO: Implement formatDate function

/**
 * Returns Tailwind color classes based on project status.
 * 
 * @param {string} status - Project status ("Active", "Completed", "In Review", etc.)
 * @returns {string} Tailwind class names for the status badge
 * 
 * Example: getStatusColor("Active") → "bg-green-100 text-green-700 ..."
 */
// TODO: Implement getStatusColor function

// TODO: Export all functions
