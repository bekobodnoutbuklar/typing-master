"use client";

import * as React from "react";
import { useAppStore } from "@/lib/store";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Keyboard,
  PenTool,
  BookOpen,
  Target,
  BarChart3,
  Settings,
  Moon,
  Sun,
  Monitor,
  ChevronLeft,
} from "lucide-react";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/typing-test", label: "Typing Test", icon: Keyboard },
  { href: "/practice", label: "Practice", icon: PenTool },
  { href: "/lessons", label: "Lessons", icon: BookOpen },
  { href: "/daily-challenge", label: "Daily Challenge", icon: Target },
  { href: "/records", label: "Records & Stats", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const { language, theme, setLanguage, setTheme } = useAppStore();
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-50 w-64 border-r border-border bg-background flex flex-col hidden md:flex">
      <div className="flex items-center justify-between h-16 px-6 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
            TM
          </div>
          <span className="text-xl font-bold text-foreground tracking-tight">Typing Master</span>
        </div>
        <ThemeButton theme={theme} setTheme={setTheme} />
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary border-r-2 border-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="space-y-2">
          <Button
            variant="outline"
            size="sm"
            className="w-full text-left"
            onClick={() => setLanguage("en")}
          >
            <span className="flex items-center gap-2">
              <span className="w-4 h-4">🇬🇧</span> English
            </span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full text-left"
            onClick={() => setLanguage("uz")}
          >
            <span className="flex items-center gap-2">
              <span className="w-4 h-4">🇺🇿</span> O&apos;zbek
            </span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full text-left"
            onClick={() => setLanguage("ru")}
          >
            <span className="flex items-center gap-2">
              <span className="w-4 h-4">🇷🇺</span> Русский
            </span>
          </Button>
        </div>
      </div>
    </aside>
  );
}

function ThemeButton({ theme, setTheme }: { theme: "light" | "dark" | "system"; setTheme: (t: "light" | "dark" | "system") => void }) {
  const icons = {
    light: <Sun className="w-4 h-4" />,
    dark: <Moon className="w-4 h-4" />,
    system: <Monitor className="w-4 h-4" />,
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="rounded-lg p-2 text-muted-foreground hover:bg-accent"
      onClick={() => {
        const next = theme === "light" ? "dark" : theme === "dark" ? "system" : "light";
        setTheme(next);
      }}
    >
      {icons[theme as keyof typeof icons]}
    </Button>
  );
}

export function MobileNav() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="md:hidden">
      <button
        className="flex items-center justify-between p-3 rounded-lg text-muted-foreground hover:bg-accent"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open menu"
      >
        <span>Menu</span>
        <ChevronLeft className={cn("w-5 h-5", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute inset-x-0 top-16 z-40 bg-background border border-border rounded-xl shadow-xl p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = typeof window !== "undefined" && window.location.pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary border-r-2 border-primary"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
                onClick={() => setOpen(false)}
              >
                <Icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground")} />
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
