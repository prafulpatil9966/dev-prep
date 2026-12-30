import type { Category } from "@/types/question";

/** Category taxonomy for the question bank. Content for each category is
 * added later — this establishes the structure the UI is built against. */
export const CATEGORIES: Category[] = [
  {
    id: "core-react",
    title: "Core React",
    description: "Components, JSX, props, rendering and the virtual DOM.",
    icon: "Atom",
  },
  {
    id: "hooks",
    title: "Hooks",
    description: "useState, useEffect, custom hooks and the rules of hooks.",
    icon: "Zap",
  },
  {
    id: "state-management",
    title: "State Management",
    description: "Lifting state, context, and external state libraries.",
    icon: "GitBranch",
  },
  {
    id: "performance",
    title: "Performance",
    description: "Memoization, re-renders, code splitting and profiling.",
    icon: "Gauge",
  },
  {
    id: "testing",
    title: "Testing",
    description: "Unit, integration and end-to-end testing strategies.",
    icon: "FlaskConical",
  },
  {
    id: "javascript-for-react",
    title: "JavaScript for React",
    description: "The JavaScript fundamentals every React interview assumes you know.",
    icon: "Braces",
  },
  {
    id: "fundamentals",
    title: "React Fundamentals",
    description: "React, Hooks, and JavaScript fundamentals.",
    icon: "Atom",
  },
  {
    id: "hooks-architecture",
    title: "Hooks and Architecture",
    description: "Rendering, state management, APIs, routing, and testing.",
    icon: "GitBranch",
  },
  {
    id: "advanced",
    title: "Advanced React",
    description: "Rendering internals, performance, debugging, and system design.",
    icon: "Gauge",
  },
  {
    id: "patterns",
    title: "Patterns & Architecture",
    description: "Composition, design patterns and folder structure.",
    icon: "Layers",
  },
];

export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find((category) => category.id === id);
}
