"use client";

import {
  BookOpen,
  CalendarCheck,
  Camera,
  Compass,
  GraduationCap,
  LayoutDashboard,
  LayoutTemplate,
  Music,
  Package,
  Sparkles,
  Store,
  TrendingUp,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const ICONS: Record<string, LucideIcon> = {
  book: BookOpen,
  calendar: CalendarCheck,
  template: LayoutTemplate,
  dashboard: LayoutDashboard,
  camera: Camera,
  music: Music,
  cap: GraduationCap,
  compass: Compass,
  sparkles: Sparkles,
  package: Package,
  store: Store,
  zap: Zap,
  trending: TrendingUp,
};

export function DynIcon({
  name,
  className,
  strokeWidth = 1.8,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = ICONS[name] ?? Sparkles;
  return <Icon className={className} strokeWidth={strokeWidth} />;
}
