import { useEffect, useRef } from "react";
import * as DM from "@radix-ui/react-dropdown-menu";
import { Bell, Menu, Moon, PanelLeft, Search, Sun } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Input, Select } from "./ui/input";
import { NAV } from "@/lib/data";
import { U, useApp } from "@/store";

export default function Topbar({ onMenu, onCollapse, collapsed, dark, toggleTheme }) {
  const { role, setRole, notes, setGq } = useApp();
  const nav = useNavigate(),
    { pathname } = useLocation();
  const [name, roleName] = U[role];
  const searchRef = useRef(null);
  const here = NAV.find((n) => (n.to === "/" ? pathname === "/" : pathname.startsWith(n.to)));

  /* "/" focuses search from anywhere that isn't already a field. */
  useEffect(() => {
    const onKey = (e) => {
      const el = e.target;
      const typing =
        el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);
      if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const submitSearch = (value) => {
    setGq(value.trim());
    nav(role === "s" ? "/" : "/agent");
  };

  return (
    <header className="sticky top-0 z-10 flex h-[52px] items-center gap-1.5 border-b border-bd bg-bg px-3 lg:gap-2 lg:px-5">
      <Button size="icon" variant="ghost" className="lg:hidden" aria-label="Open menu" onClick={onMenu}>
        <Menu className="size-4" />
      </Button>
      <Button
        size="icon"
        variant="ghost"
        className="hidden lg:inline-flex"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        onClick={onCollapse}
      >
        <PanelLeft className="size-4" />
      </Button>

      <div className="min-w-0 flex-1 truncate text-mu" aria-label="Breadcrumb">
        <span className="hidden sm:inline">CampusCare / </span>
        <b className="font-medium text-tx">{here?.label || "Help Center"}</b>
      </div>

      <div className="relative hidden md:block">
        <Search
          className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-mt"
          aria-hidden="true"
        />
        <Input
          ref={searchRef}
          aria-label="Search tickets and guides"
          className="w-56 pl-8 pr-8"
          placeholder="Search tickets and guides…"
          onKeyDown={(e) => {
            if (e.key === "Enter") submitSearch(e.target.value);
            if (e.key === "Escape") e.currentTarget.blur();
          }}
        />
        <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-bd2 bg-b2 px-1 font-sans text-[10px] leading-4 text-mt">
          /
        </kbd>
      </div>

      <Button
        size="icon"
        variant="ghost"
        aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
        onClick={toggleTheme}
      >
        {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </Button>

      <DM.Root>
        <DM.Trigger asChild>
          <Button size="icon" variant="ghost" className="relative" aria-label={`Notifications (${notes.length})`}>
            <Bell className="size-4" />
            {notes.length > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-ac px-1 text-[9px] font-semibold leading-none text-btt">
                {notes.length}
              </span>
            )}
          </Button>
        </DM.Trigger>
        <DM.Portal>
          <DM.Content
            align="end"
            sideOffset={8}
            className="anim-pop z-50 w-80 overflow-hidden rounded-lg border border-bd bg-sf shadow-lg"
          >
            <div className="flex items-center justify-between border-b border-bd px-3 py-2">
              <span className="text-xs font-medium text-mu">Notifications</span>
              <span className="text-[11px] tabular-nums text-mt">{notes.length}</span>
            </div>
            <div className="max-h-80 overflow-y-auto p-1">
              {notes.length ? (
                notes.map((n, i) => (
                  <DM.Item
                    key={i}
                    className="cursor-default rounded-md px-2 py-2 text-[13px] outline-none data-[highlighted]:bg-b2"
                  >
                    {n}
                  </DM.Item>
                ))
              ) : (
                <p className="px-2 py-6 text-center text-mu">You’re all caught up.</p>
              )}
            </div>
          </DM.Content>
        </DM.Portal>
      </DM.Root>

      <div className="mx-0.5 hidden h-5 w-px bg-bd sm:block" aria-hidden="true" />

      <Select
        aria-label="Demo role"
        className="w-auto max-w-[132px] text-xs"
        value={role}
        onChange={(e) => {
          setRole(e.target.value);
          nav("/");
        }}
      >
        {Object.entries(U).map(([k, v]) => (
          <option key={k} value={k}>
            {v[1]}
          </option>
        ))}
      </Select>

      <span
        title={`${name} · ${roleName}`}
        className="hidden size-7 shrink-0 items-center justify-center rounded-full border border-bd2 bg-b2 text-[11px] font-semibold text-mu sm:flex"
      >
        {name
          .split(" ")
          .map((w) => w[0])
          .join("")}
      </span>
    </header>
  );
}
