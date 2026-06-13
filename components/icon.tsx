import * as React from "react";
import {
  Zap,
  Droplets,
  Refrigerator,
  KeyRound,
  PaintRoller,
  Hammer,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  Zap,
  Droplets,
  Refrigerator,
  KeyRound,
  PaintRoller,
  Hammer,
};

export function CategoryIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Comp = MAP[name] ?? Hammer;
  return <Comp className={className} />;
}
