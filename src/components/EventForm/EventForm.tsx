"use client";

import { useState, type FormEvent } from "react";
import { useEvent } from "@/context/EventContext";
import {
  eventStatuses,
  formatEventDate,
  timezones,
  type EventStatus,
} from "@/data/event";
import Button from "@/components/Button/Button";
import Field from "@/components/Field/Field";
import styles from "./EventForm.module.scss";

export default function EventForm() {
  const { event, updateEvent } = useEvent();
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    name: event.name,
    logo: event.logo,
    startDate: event.startDate,
    endDate: event.endDate,
    location: event.location,
    venue: event.venue,
    timezone: event.timezone,
    status: event.status,
    website: event.website,
    description: event.description,
  });

  function setField<Key extends keyof typeof form>(key: Key, value: (typeof form)[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
    setSaved(false);
  }

  function onLogoChange(fileList: FileList | null) {
    const file = fileList?.[0];

    if (!file) {
      return;
    }

    setField("logo", URL.createObjectURL(file));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    updateEvent({
      name: form.name,
      logo: form.logo,
      startDate: form.startDate,
      endDate: form.endDate,
      location: form.location,
      locationShort: form.location,
      venue: form.venue,
      timezone: form.timezone,
      status: form.status,
      website: form.website,
      description: form.description,
      date: formatEventDate(form.startDate, form.endDate),
    });
    setSaved(true);
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      {saved ? (
        <p className={styles.notice} role="status">
          Event details saved for this session.
        </p>
      ) : null}

      <div className={styles.grid}>
        <Field label="Event name" htmlFor="event-name">
          <input
            id="event-name"
            name="name"
            value={form.name}
            onChange={(event) => setField("name", event.target.value)}
            required
          />
        </Field>

        <Field label="Status" htmlFor="event-status">
          <select
            id="event-status"
            name="status"
            value={form.status}
            onChange={(event) => setField("status", event.target.value as EventStatus)}
          >
            {eventStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </Field>

        <div className={`${styles.logoField} ${styles.wide}`}>
          <p className={styles.logoLabel}>Logo</p>
          <div className={styles.logoRow}>
            <div className={styles.logoPreview}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={form.logo} alt="" className={styles.logoImage} />
            </div>
            <label className={styles.fileButton}>
              Change logo
              <input
                type="file"
                accept="image/*"
                className={styles.fileInput}
                onChange={(event) => onLogoChange(event.target.files)}
              />
            </label>
          </div>
        </div>

        <Field label="Start date" htmlFor="event-start">
          <input
            id="event-start"
            name="startDate"
            type="date"
            value={form.startDate}
            onChange={(event) => setField("startDate", event.target.value)}
            required
          />
        </Field>

        <Field label="End date" htmlFor="event-end">
          <input
            id="event-end"
            name="endDate"
            type="date"
            value={form.endDate}
            min={form.startDate}
            onChange={(event) => setField("endDate", event.target.value)}
            required
          />
        </Field>

        <Field label="Location" htmlFor="event-location">
          <input
            id="event-location"
            name="location"
            value={form.location}
            onChange={(event) => setField("location", event.target.value)}
            required
          />
        </Field>

        <Field label="Venue" htmlFor="event-venue">
          <input
            id="event-venue"
            name="venue"
            value={form.venue}
            onChange={(event) => setField("venue", event.target.value)}
          />
        </Field>

        <Field label="Timezone" htmlFor="event-timezone">
          <select
            id="event-timezone"
            name="timezone"
            value={form.timezone}
            onChange={(event) => setField("timezone", event.target.value)}
          >
            {timezones.map((zone) => (
              <option key={zone.value} value={zone.value}>
                {zone.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Public website" htmlFor="event-website">
          <input
            id="event-website"
            name="website"
            type="url"
            value={form.website}
            onChange={(event) => setField("website", event.target.value)}
          />
        </Field>

        <div className={styles.wide}>
          <Field label="Description" htmlFor="event-description">
            <textarea
              id="event-description"
              name="description"
              value={form.description}
              onChange={(event) => setField("description", event.target.value)}
            />
          </Field>
        </div>
      </div>

      <div className={styles.actions}>
        <Button href="/" variant="secondary">
          Cancel
        </Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}
