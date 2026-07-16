import { cn } from "@/lib/utils";

interface IconProps {
  name: string;
  className?: string;
  filled?: boolean;
  "aria-hidden"?: boolean;
}

/**
 * Material Symbols (Outlined) icon wrapper.
 */
export function Icon({ name, className, filled, ...rest }: IconProps) {
  return (
    <span
      aria-hidden={rest["aria-hidden"] ?? true}
      className={cn("material-symbols-outlined", filled && "fill-icon", className)}
    >
      {name}
    </span>
  );
}
