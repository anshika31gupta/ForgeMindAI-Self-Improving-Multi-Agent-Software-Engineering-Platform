"use client";

import { Fragment } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

export interface Crumb {
  label: string;
  active?: boolean;
}

interface TopbarProps {
  breadcrumbs: Crumb[];
  searchPlaceholder?: string;
  showSearch?: boolean;
  onMenuClick?: () => void;
}

export function Topbar({ breadcrumbs, searchPlaceholder, showSearch = true, onMenuClick }: TopbarProps) {
  return (
    <header className="fixed left-0 top-0 right-0 z-40 flex h-14 items-center justify-between border-b border-slate-border bg-surface/80 px-md backdrop-blur-xl lg:left-64 lg:px-lg">
      <div className="flex min-w-0 flex-1 items-center gap-md">
        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={onMenuClick}
          className="text-on-surface-variant transition-colors hover:text-primary lg:hidden"
          aria-label="Open navigation"
        >
          <Icon name="menu" />
        </button>

        {showSearch && (
          <div className="relative hidden w-full max-w-96 sm:block">
            <Icon
              name="search"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant"
            />
            <input
              type="text"
              placeholder={searchPlaceholder ?? "Search traces..."}
              className="w-full rounded-lg border border-slate-border bg-surface-container-low py-1.5 pl-10 pr-sm font-code-sm text-code-sm placeholder:text-on-surface-variant focus:border-primary/50 focus:outline-none"
            />
          </div>
        )}

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="hidden items-center gap-2 font-code-sm text-code-sm text-on-surface-variant md:flex">
          {breadcrumbs.map((crumb, i) => (
            <Fragment key={crumb.label}>
              {i > 0 && <Icon name="chevron_right" className="text-[14px]" />}
              <span className={cn(crumb.active && "font-bold text-primary")}>{crumb.label}</span>
            </Fragment>
          ))}
        </nav>
      </div>

      {/* Right cluster */}
      <div className="flex items-center gap-md">
        <button type="button" className="text-on-surface-variant transition-colors hover:text-primary" aria-label="Notifications">
          <span className="relative inline-flex">
            <Icon name="notifications" />
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-primary-container" />
          </span>
        </button>
        <button type="button" className="text-on-surface-variant transition-colors hover:text-primary" aria-label="Help">
          <Icon name="help_outline" />
        </button>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-container text-xs font-bold text-on-primary-container">
          FM
        </div>
      </div>
    </header>
  );
}
