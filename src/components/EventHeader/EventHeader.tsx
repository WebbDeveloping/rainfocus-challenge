"use client";

import Link from "next/link";
import { useEvent } from "@/context/EventContext";
import styles from "./EventHeader.module.scss";

type EventHeaderProps = {
  showEdit?: boolean;
};

export default function EventHeader({ showEdit = true }: EventHeaderProps) {
  const { event } = useEvent();

  return (
    <header className={styles.header}>
      <div className={styles.identity}>
        <div className={styles.logo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={event.logo} alt="" className={styles.logoImage} />
        </div>
        <div className={styles.copy}>
          <h1 className={styles.title}>{event.name}</h1>
          <div className={styles.details}>
            <p>{event.date}</p>
            <p>{event.location}</p>
          </div>
        </div>
      </div>
      {showEdit ? (
        <Link href="/event" className={styles.edit}>
          <span className={styles.editLabel}>Edit event</span>
          <PencilIcon />
        </Link>
      ) : null}
    </header>
  );
}

function PencilIcon() {
  return (
    <svg
      className={styles.editIcon}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14.5 2.5a1.768 1.768 0 0 1 2.5 2.5L6.75 15.25 3 16l.75-3.75L14.5 2.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}
