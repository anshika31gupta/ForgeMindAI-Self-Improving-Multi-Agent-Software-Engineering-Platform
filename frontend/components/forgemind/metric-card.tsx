import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

interface MetricCardProps {
  label: string;
  value: ReactNode;
  /** Tailwind text color class for the value, e.g. "text-cyber-lime". */
  valueClassName?: string;
  /** Small text shown before the value (e.g. a status dot handled via `leading`). */
  leading?: ReactNode;
  /** Icon shown in a rounded chip on the right. */
  icon?: string;
  iconClassName?: string;
  /** Right-aligned trailing content (overrides icon chip). */
  trailing?: ReactNode;
  className?: string;
}

export function MetricCard({
  label,
  value,
  valueClassName,
  leading,
  icon,
  iconClassName,
  trailing,
  className,
}: MetricCardProps) {
  return (
    <div className={cn("widget-card flex items-center justify-between p-md", className)}>
      <div className="min-w-0">
        <p className="mb-1 font-label-caps text-label-caps text-on-surface-variant">{label}</p>
        <div className="flex items-center gap-sm">
          {leading}
          <span className={cn("font-headline-md text-headline-md font-bold text-on-surface", valueClassName)}>{value}</span>
        </div>
      </div>

      {trailing ??
        (icon ? (
          <div className="rounded bg-surface-container-high p-2">
            <Icon name={icon} className={cn("text-primary", iconClassName)} />
          </div>
        ) : null)}
    </div>
  );
}
