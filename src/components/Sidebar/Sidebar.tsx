"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  isNavChildActive,
  isNavItemActive,
  navigation,
} from "@/data/navigation";
import { images } from "@/data/assets";
import { useEvent } from "@/context/EventContext";
import styles from "./Sidebar.module.scss";

type SidebarProps = {
  open: boolean;
  onClose: () => void;
};

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { event } = useEvent();

  return (
    <aside
      className={`${styles.sidebar} ${open ? styles.open : ""}`}
      aria-label="Event navigation"
    >
      <div className={styles.rail}>
        <div className={styles.railTop}>
          <Link href="/" className={styles.navLogoLink} aria-label="RainFocus" onClick={onClose}>
            <Image
              src={images.navLogo}
              alt=""
              width={48}
              height={64}
              className={styles.navLogo}
            />
          </Link>
          <div className={styles.org}>
            <Image
              src={images.navOrg}
              alt=""
              width={32}
              height={32}
              className={styles.orgIcon}
            />
          </div>
        </div>

        <div className={styles.user}>
          <span className={styles.avatar} aria-label={`Signed in as ${event.userInitials}`}>
            {event.userInitials}
          </span>
        </div>
      </div>

      <div className={styles.panel}>
        <div className={styles.brand}>
          <p className={styles.eventName}>{event.name}</p>
        </div>

        <p className={styles.meta}>
          <span>{event.locationShort}</span>
          <span className={styles.metaSep} aria-hidden="true">
            •
          </span>
          <span>{event.date}</span>
        </p>

        <form
          className={styles.search}
          role="search"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="sidebar-search" className={styles.searchLabel}>
            Search
          </label>
          <div className={styles.searchField}>
            <span className={styles.searchIcon} aria-hidden="true">
              <img src={images.search} alt="" width={16} height={16} />
            </span>
            <input
              id="sidebar-search"
              type="search"
              placeholder="Search"
              autoComplete="off"
            />
          </div>
        </form>

        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.navList}>
            {navigation.map((item) => {
              const isActive = isNavItemActive(item.href, pathname);

              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className={`${styles.navItem} ${isActive ? styles.navItemActive : ""}`}
                    aria-current={isActive && !item.children ? "page" : undefined}
                    onClick={onClose}
                  >
                    <span
                      className={`${styles.navIcon} ${isActive ? styles.navIconActive : ""}`}
                      aria-hidden="true"
                    />
                    {item.label}
                  </Link>
                  {isActive && item.children ? (
                    <ul className={styles.subnav}>
                      {item.children.map((child) => {
                        const childActive = isNavChildActive(child.href, pathname);

                        return (
                          <li key={child.id}>
                            <Link
                              href={child.href}
                              className={childActive ? styles.subnavActive : undefined}
                              aria-current={childActive ? "page" : undefined}
                              onClick={onClose}
                            >
                              {child.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
