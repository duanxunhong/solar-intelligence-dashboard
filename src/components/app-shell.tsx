"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/data";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("solar-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const enabled = saved ? saved === "dark" : prefersDark;
    setDark(enabled);
    document.documentElement.classList.toggle("dark", enabled);
  }, []);

  function toggleDarkMode() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("solar-theme", next ? "dark" : "light");
  }

  return (
    <div className="min-h-screen bg-panel text-ink dark:bg-[#0f1724] dark:text-slate-50">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-72 border-r border-line bg-white px-4 py-4 transition-transform dark:border-white/10 dark:bg-graphite lg:translate-x-0",
          menuOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
              <span className="grid size-10 place-items-center rounded-lg bg-ink text-sm font-bold text-white dark:bg-solar dark:text-ink">
                SI
              </span>
              <span>
                <span className="block text-sm font-semibold">Solar Intelligence</span>
                <span className="muted block text-xs">Marketing command center</span>
              </span>
            </Link>
            <button
              className="focus-ring grid size-9 place-items-center rounded-lg border border-line dark:border-white/10 lg:hidden"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="mt-8 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition",
                    active
                      ? "bg-ink text-white dark:bg-solar dark:text-ink"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10",
                  )}
                >
                  <Icon size={18} />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto rounded-lg border border-line bg-panel p-3 dark:border-white/10 dark:bg-white/[0.04]">
            <p className="text-sm font-semibold">Pipeline Health</p>
            <p className="muted mt-1">3 integrations are ready for API credentials.</p>
            <div className="mt-3 h-2 rounded-full bg-slate-200 dark:bg-slate-700">
              <div className="h-2 w-3/4 rounded-full bg-mint" />
            </div>
          </div>
        </div>
      </aside>

      {menuOpen ? <div className="fixed inset-0 z-30 bg-black/30 lg:hidden" onClick={() => setMenuOpen(false)} /> : null}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-line bg-white/90 px-4 py-3 backdrop-blur dark:border-white/10 dark:bg-[#0f1724]/90 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              className="focus-ring grid size-10 place-items-center rounded-lg border border-line dark:border-white/10 lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={19} />
            </button>
            <div className="hidden min-h-10 flex-1 items-center gap-2 rounded-lg border border-line bg-panel px-3 text-sm text-slate-500 dark:border-white/10 dark:bg-white/[0.04] sm:flex">
              <Search size={17} />
              Search markets, brands, policies, blackouts
            </div>
            <div className="ml-auto flex items-center gap-2">
              <button
                className="focus-ring grid size-10 place-items-center rounded-lg border border-line bg-white dark:border-white/10 dark:bg-white/[0.04]"
                onClick={toggleDarkMode}
                aria-label="Toggle dark mode"
                title="Toggle dark mode"
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <div className="hidden rounded-lg border border-line px-3 py-2 text-sm font-medium dark:border-white/10 md:block">
                Admin
              </div>
            </div>
          </div>
        </header>
        <main className="px-4 py-5 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
