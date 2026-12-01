// AppShell.tsx: copy into the app as src/components/AppShell.tsx (needs src/lib/router.ts).
// The frame every work app needs (core/00-CORE.md, rule 1):
//   desktop  side menu (grouped, collapses to icons) + top bar (page title, search, notifications, account menu)
//   phone    top bar with a menu button (the side menu opens as a sheet) + a bottom tab bar for the main screens
// One nav list, filtered by role, so each person sees only their screens. shadcn/ui + lucide-react only.
// Needs <TooltipProvider> once around the app (see App.tsx) for the icon tooltips.
// Prefer the kit? list_blocks { group: "layout" } has sidebar, sidenest, nav, account, bell, cmdk and tabbar
// blocks; get_block gives each one's data shape. This file is the hand-written equivalent you can restyle freely.
import { useState, type ComponentType, type ReactNode } from "react";
import { Bell, ChevronsLeft, ChevronsRight, LogOut, Menu, MoreHorizontal, Search, Settings, UserRound } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { go, isActive } from "@/lib/router";

export type Role = "admin" | "staff" | "user";

export type NavItem = {
  to: string; // hash route, e.g. "/bookings"
  label: string;
  icon: ComponentType<{ className?: string }>;
  roles: Role[]; // who sees it
  badge?: number; // a count that needs attention (shown when > 0)
  tab?: boolean; // one of the (max 4) phone tab bar items
};
export type NavSection = { label: string; items: NavItem[] };

export type ShellUser = { name?: string; email?: string; role: Role };

type Props = {
  brand: { name: string; logo?: ReactNode }; // logo: an <img> or an icon; falls back to the first letter
  nav: NavSection[];
  user: ShellUser;
  path: string; // from useRoute()
  title?: string; // page title in the top bar; defaults to the active nav item's label
  actions?: ReactNode; // the page's main buttons, shown in the top bar on desktop
  notifications?: { count: number; to: string }; // leave out when the app has nothing to notify
  onSearch?: () => void; // open a Cmd+K search (kit "cmdk" block, or shadcn Command inside a Dialog)
  onSignOut: () => void;
  children: ReactNode;
};

const initials = (u: ShellUser) =>
  (u.name || u.email || "?").split(/[\s@.]+/).filter(Boolean).slice(0, 2).map((s) => s[0]!.toUpperCase()).join("");

export function visibleNav(nav: NavSection[], role: Role): NavSection[] {
  return nav
    .map((s) => ({ ...s, items: s.items.filter((i) => i.roles.includes(role)) }))
    .filter((s) => s.items.length > 0);
}

export function AppShell({ brand, nav, user, path, title, actions, notifications, onSearch, onSignOut, children }: Props) {
  const sections = visibleNav(nav, user.role);
  const items = sections.flatMap((s) => s.items);
  const current = items.find((i) => isActive(path, i.to));
  const [collapsed, setCollapsed] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const tabs = (items.some((i) => i.tab) ? items.filter((i) => i.tab) : items).slice(0, 4);
  const hasMore = items.length > tabs.length;
  const open = (to: string) => {
    setSheetOpen(false);
    go(to);
  };

  const Logo = ({ small = false }: { small?: boolean }) => (
    <button type="button" onClick={() => open("/")} className="flex min-w-0 items-center gap-2 text-left" aria-label={`${brand.name} home`}>
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground">
        {brand.logo ?? brand.name.slice(0, 1)}
      </span>
      {!small && <span className="truncate font-semibold tracking-tight">{brand.name}</span>}
    </button>
  );

  const NavLinks = ({ iconsOnly = false }: { iconsOnly?: boolean }) => (
    <nav className="grid gap-5" aria-label="Main">
      {sections.map((s) => (
        <div key={s.label || "main"} className="grid gap-1">
          {s.label && !iconsOnly && <p className="px-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">{s.label}</p>}
          {s.items.map((item) => {
            const Icon = item.icon;
            const on = isActive(path, item.to);
            const link = (
              <button
                key={item.to}
                type="button"
                onClick={() => open(item.to)}
                aria-current={on ? "page" : undefined}
                aria-label={iconsOnly ? item.label : undefined}
                className={cn(
                  "relative flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors",
                  iconsOnly && "justify-center px-0",
                  on ? "bg-primary text-primary-foreground" : "text-foreground/80 hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="size-4 shrink-0" />
                {!iconsOnly && <span className="truncate">{item.label}</span>}
                {!!item.badge && item.badge > 0 && (
                  <span
                    className={cn(
                      "ml-auto rounded-full px-1.5 text-[11px] font-semibold tabular-nums",
                      on ? "bg-primary-foreground/20" : "bg-primary/10 text-primary",
                      iconsOnly && "absolute right-1 top-1 ml-0",
                    )}
                  >
                    {item.badge > 99 ? "99+" : item.badge}
                  </span>
                )}
              </button>
            );
            return iconsOnly ? (
              <Tooltip key={item.to}>
                <TooltipTrigger asChild>{link}</TooltipTrigger>
                <TooltipContent side="right">{item.label}</TooltipContent>
              </Tooltip>
            ) : (
              link
            );
          })}
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-[100dvh] bg-background text-foreground lg:flex">
      {/* Desktop side menu */}
      <aside
        className={cn(
          "sticky top-0 hidden h-[100dvh] shrink-0 flex-col border-r bg-sidebar p-3 transition-[width] duration-200 lg:flex",
          collapsed ? "w-[68px]" : "w-[248px]",
        )}
      >
        <div className={cn("mb-6 flex items-center px-1 pt-1", collapsed ? "justify-center" : "justify-between")}>
          <Logo small={collapsed} />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <NavLinks iconsOnly={collapsed} />
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="mt-3 justify-center"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand menu" : "Collapse menu"}
        >
          {collapsed ? <ChevronsRight className="size-4" /> : <ChevronsLeft className="size-4" />}
        </Button>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-background/90 px-3 backdrop-blur sm:px-4 lg:h-16 lg:px-6">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSheetOpen(true)} aria-label="Open menu">
            <Menu className="size-5" />
          </Button>
          <h1 className="min-w-0 flex-1 truncate text-base font-semibold tracking-tight lg:text-lg">{title ?? current?.label ?? brand.name}</h1>
          {actions && <div className="hidden items-center gap-2 md:flex">{actions}</div>}
          {onSearch && (
            <Button variant="outline" size="sm" onClick={onSearch} className="hidden gap-2 text-muted-foreground sm:flex" aria-label="Search">
              <Search className="size-4" />
              <span>Search</span>
              <kbd className="rounded border px-1 text-[10px]">Ctrl K</kbd>
            </Button>
          )}
          {onSearch && (
            <Button variant="ghost" size="icon" onClick={onSearch} className="sm:hidden" aria-label="Search">
              <Search className="size-5" />
            </Button>
          )}
          {notifications && (
            <Button variant="ghost" size="icon" className="relative" onClick={() => open(notifications.to)} aria-label={`Notifications, ${notifications.count} new`}>
              <Bell className="size-5" />
              {notifications.count > 0 && (
                <span className="absolute right-1.5 top-1.5 grid min-w-4 place-items-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-white tabular-nums">
                  {notifications.count > 9 ? "9+" : notifications.count}
                </span>
              )}
            </Button>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full" aria-label="Account menu">
                <Avatar className="size-8">
                  <AvatarFallback className="text-xs">{initials(user)}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel className="grid">
                <span className="truncate">{user.name || "Signed in"}</span>
                <span className="truncate text-xs font-normal text-muted-foreground">
                  {user.email} · {user.role}
                </span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => open("/profile")}>
                <UserRound className="size-4" /> Profile
              </DropdownMenuItem>
              {user.role === "admin" && (
                <DropdownMenuItem onSelect={() => open("/settings")}>
                  <Settings className="size-4" /> Settings
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={onSignOut}>
                <LogOut className="size-4" /> Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        {/* Page. Bottom padding keeps content clear of the phone tab bar. */}
        <main className="mx-auto w-full min-w-0 max-w-7xl flex-1 px-4 pb-[calc(5rem+env(safe-area-inset-bottom))] pt-5 sm:px-6 lg:px-8 lg:pb-10">
          {actions && <div className="mb-4 flex flex-wrap gap-2 md:hidden">{actions}</div>}
          {children}
        </main>
      </div>

      {/* Phone: the whole menu as a sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="left" className="w-72 p-4">
          <SheetHeader className="p-0 pr-8">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <Logo />
          </SheetHeader>
          <div className="mt-6 overflow-y-auto">
            <NavLinks />
          </div>
        </SheetContent>
      </Sheet>

      {/* Phone: bottom tab bar with the main screens */}
      <nav
        aria-label="Main screens"
        className="fixed inset-x-0 bottom-0 z-30 grid border-t bg-background/95 backdrop-blur lg:hidden"
        style={{ gridTemplateColumns: `repeat(${tabs.length + (hasMore ? 1 : 0)}, minmax(0, 1fr))`, paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        {tabs.map((item) => {
          const Icon = item.icon;
          const on = isActive(path, item.to);
          return (
            <button
              key={item.to}
              type="button"
              onClick={() => open(item.to)}
              aria-current={on ? "page" : undefined}
              className={cn("flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium", on ? "text-primary" : "text-muted-foreground")}
            >
              <Icon className="size-5" />
              <span className="max-w-full truncate px-1">{item.label}</span>
            </button>
          );
        })}
        {hasMore && (
          <button type="button" onClick={() => setSheetOpen(true)} className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground">
            <MoreHorizontal className="size-5" />
            More
          </button>
        )}
      </nav>
    </div>
  );
}
