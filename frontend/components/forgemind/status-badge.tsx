import { cn } from "@/lib/utils";

export type StatusVariant = "running" | "stabilizing" | "failed" | "hibernated";

const variantStyles: Record<StatusVariant, { wrapper: string; dot: string; pulse: boolean }> = {
  running: {
    wrapper: "bg-cyber-lime/10 text-cyber-lime border-cyber-lime/20",
    dot: "bg-cyber-lime",
    pulse: true,
  },
  stabilizing: {
    wrapper: "bg-cyan-tech/10 text-cyan-tech border-cyan-tech/20",
    dot: "bg-cyan-tech",
    pulse: false,
  },
  failed: {
    wrapper: "bg-crimson-error/10 text-crimson-error border-crimson-error/20",
    dot: "bg-crimson-error",
    pulse: false,
  },
  hibernated: {
    wrapper: "bg-surface-variant text-on-surface-variant border-slate-border",
    dot: "bg-on-surface-variant",
    pulse: false,
  },
};

interface StatusBadgeProps {
  variant: StatusVariant;
  label: string;
  className?: string;
}

export function StatusBadge({ variant, label, className }: StatusBadgeProps) {
  const styles = variantStyles[variant];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-label-caps text-[9px] uppercase",
        styles.wrapper,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", styles.dot, styles.pulse && "animate-pulse")} />
      {label}
    </span>
  );
}
