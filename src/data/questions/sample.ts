import type { Question } from "@/types/question";

/**
 * Placeholder sample content ONLY — used to build and verify the reading
 * layout, navigation and offline caching. The full question bank is
 * populated in a later pass.
 */
export const SAMPLE_QUESTIONS: Question[] = [
  {
    id: "q-virtual-dom",
    slug: "what-is-the-virtual-dom",
    setId: "set-a",
    setPosition: 4,
    categoryId: "core-react",
    difficulty: "easy",
    topic: "Virtual DOM",
    question: "What is the virtual DOM, and why does React use it?",
    answer:
      "The virtual DOM is a lightweight in-memory representation of the real DOM. " +
      "When state changes, React builds a new virtual DOM tree, diffs it against " +
      "the previous one, and applies only the minimal set of real DOM updates " +
      "needed. This batching and diffing step is cheaper than touching the real " +
      "DOM directly for every change, which is comparatively slow.",
    explanation:
      "This record is preserved from the existing question bank. It explains the virtual DOM and reconciliation at a high level.",
    revisionNotes:
      "Review: virtual DOM representation, diffing, and batching of DOM updates.",
    contentStatus: "original",
    tags: ["rendering", "fundamentals"],
  },
  {
    id: "q-use-effect-deps",
    slug: "why-do-useeffect-dependencies-matter",
    setId: "set-b",
    setPosition: 4,
    categoryId: "hooks",
    difficulty: "medium",
    topic: "useEffect dependencies",
    question: "Why does the dependency array in useEffect matter?",
    answer:
      "The dependency array tells React when to re-run an effect. Omitting a " +
      "value that the effect reads can cause it to run with stale data (a " +
      "classic 'stale closure' bug), while passing an empty array makes the " +
      "effect run only once, on mount. React's exhaustive-deps lint rule helps " +
      "catch dependencies that were read but not declared.",
    explanation:
      "This record is preserved from the existing question bank. It distinguishes dependency-driven effect runs from stale closures.",
    revisionNotes:
      "Review: dependency arrays, stale closures, mount-only effects, and exhaustive-deps linting.",
    contentStatus: "original",
    tags: ["hooks", "closures"],
  },
  {
    id: "q-this-binding",
    slug: "how-does-this-behave-in-arrow-vs-regular-functions",
    setId: "set-c",
    setPosition: 3,
    categoryId: "javascript-for-react",
    difficulty: "medium",
    topic: "Arrow functions",
    question: "How does `this` behave differently in arrow functions vs. regular functions?",
    answer:
      "A regular function gets its own `this`, determined by how it's called " +
      "(method call, plain call, `bind`/`call`/`apply`, or `new`). An arrow " +
      "function has no `this` of its own — it captures `this` lexically from " +
      "the enclosing scope at the time it's defined. This is why arrow " +
      "functions are convenient for class method handlers and callbacks in " +
      "React: they automatically keep `this` bound to the surrounding context " +
      "without needing an explicit `.bind(this)`.",
    explanation:
      "This record is preserved from the existing question bank. It compares dynamic `this` binding with lexical `this` capture.",
    revisionNotes:
      "Review: regular-function call binding and arrow-function lexical scope.",
    contentStatus: "original",
    tags: ["javascript", "closures", "this"],
  },
];

