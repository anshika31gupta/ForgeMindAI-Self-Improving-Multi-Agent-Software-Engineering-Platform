import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

interface ChartCardProps {
  title: string;
  /** Optional icon rendered before the title. */
  titleIcon?: string;
  titleIconClassName?: string;
  /** Right-aligned header content (status, actions). */
  actions?: ReactNode;
  /** When true, header sits on its own subtle bar with a bottom border. */
  headerBar?: boolean;
  /** When true, removes body padding (useful for scroll regions). */
  flush?: boolean;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}

export function ChartCard({
  title,
  titleIcon,
  titleIconClassName,
  actions,
  headerBar = false,
  flush = false,
  className,
  bodyClassName,
  children,
}: ChartCardProps) {
  return (
    <div className={cn("widget-card flex flex-col overflow-hidden", className)}>
      <div
        className={cn(
          "flex items-center justify-between",
          headerBar ? "border-b border-slate-border bg-surface-container/20 p-md" : "mb-md p-md pb-0"
        )}
      >
        <div className="flex items-center gap-sm">
          {titleIcon && <Icon name={titleIcon} className={cn("text-primary", titleIconClassName)} />}
          <h3 className="font-label-caps text-label-caps text-on-surface">{title}</h3>
        </div>
        {actions}
      </div>
      <div className={cn("flex-1 flex flex-col", !flush && "px-md pb-md", bodyClassName)}>{children}</div>
    </div>
  );
}
