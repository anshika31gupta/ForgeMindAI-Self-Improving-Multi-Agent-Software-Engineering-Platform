import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface Column<T> {
  /** Header label (rendered uppercase). Leave empty for action columns. */
  header: string;
  /** Cell renderer. */
  cell: (row: T) => ReactNode;
  className?: string;
  headerClassName?: string;
  align?: "left" | "center" | "right";
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  getRowKey: (row: T, index: number) => string;
  className?: string;
}

const alignMap = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const;

export function DataTable<T>({ columns, data, getRowKey, className }: DataTableProps<T>) {
  return (
    <div className={cn("overflow-x-auto rounded-xl border border-slate-border", className)}>
      <table className="w-full border-collapse bg-surface-container/30 text-left">
        <thead>
          <tr className="border-b border-slate-border bg-surface-container-high">
            {columns.map((col, i) => (
              <th
                key={col.header || `col-${i}`}
                className={cn(
                  "px-lg py-md font-label-caps text-label-caps uppercase text-outline",
                  col.align && alignMap[col.align],
                  col.headerClassName
                )}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-border font-code-sm text-code-sm">
          {data.map((row, rowIndex) => (
            <tr
              key={getRowKey(row, rowIndex)}
              className="group transition-colors hover:bg-surface-container hover:shadow-[inset_4px_0_0_0_#c0c1ff]"
            >
              {columns.map((col, i) => (
                <td
                  key={col.header || `cell-${i}`}
                  className={cn("px-lg py-lg", col.align && alignMap[col.align], col.className)}
                >
                  {col.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
