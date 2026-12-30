import type { ComponentType } from "react";
import { Bookmark, Home, ListTree, RotateCcw, Settings, Target } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}

/** Single source of truth for navigation, shared by the mobile bottom tab
 * bar and the desktop/tablet sidebar so they can never drift apart. */
export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", icon: Home },
  { href: "/questions", label: "Questions", icon: ListTree },
  { href: "/practice", label: "Practice", icon: Target },
  { href: "/revision", label: "Revision", icon: RotateCcw },
  { href: "/bookmarks", label: "Bookmarks", icon: Bookmark },
  { href: "/settings", label: "Settings", icon: Settings },
];
