"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar/Sidebar";
import { EventProvider } from "@/context/EventContext";
import { NAV_BREAKPOINT } from "@/constants/breakpoints";
import styles from "./AppShell.module.scss";

type AppShellProps = {
  children: React.ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(`(min-width: ${NAV_BREAKPOINT}rem)`);

    function onChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setOpen(false);
      }
    }

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <EventProvider>
      <div className={styles.shell}>
        {open ? (
          <button
            type="button"
            className={styles.backdrop}
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
        ) : null}

        <Sidebar open={open} onClose={() => setOpen(false)} />

        <div className={styles.main}>
          <button
            type="button"
            className={styles.menuToggle}
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </button>
          {children}
        </div>
      </div>
    </EventProvider>
  );
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 5h14M3 10h14M3 15h14"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
