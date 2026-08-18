"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  attendees as initialAttendees,
  attendeePackageNames,
  attendeeTypeNames,
  formatCurrency,
  formatRegisteredDate,
  nextOrderId,
  packagePrice,
  registrationStatuses,
  type Attendee,
  type RegistrationStatus,
} from "@/data/attendees";
import Button from "@/components/Button/Button";
import Field from "@/components/Field/Field";
import Modal from "@/components/Modal/Modal";
import styles from "./Attendees.module.scss";

type FormState = {
  name: string;
  email: string;
  company: string;
  title: string;
  type: string;
  package: string;
  status: RegistrationStatus;
};

const emptyForm: FormState = {
  name: "",
  email: "",
  company: "",
  title: "",
  type: attendeeTypeNames[0],
  package: attendeePackageNames[0],
  status: "Pending",
};

function chipTone(status: RegistrationStatus) {
  if (status === "Registered") {
    return "registered";
  }

  if (status === "Pending") {
    return "pending";
  }

  return "muted";
}

export default function Attendees() {
  const [people, setPeople] = useState(initialAttendees);
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [packageFilter, setPackageFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selected, setSelected] = useState<Attendee | null>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return people.filter((person) => {
      const matchesQuery =
        needle === "" ||
        [person.name, person.email, person.company, person.title]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      const matchesType = typeFilter === "All" || person.type === typeFilter;
      const matchesPackage =
        packageFilter === "All" || person.package === packageFilter;
      const matchesStatus =
        statusFilter === "All" || person.status === statusFilter;

      return matchesQuery && matchesType && matchesPackage && matchesStatus;
    });
  }, [people, query, typeFilter, packageFilter, statusFilter]);

  function setField<Key extends keyof FormState>(key: Key, value: FormState[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function openCreate() {
    setForm(emptyForm);
    setAdding(true);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const created: Attendee = {
      id: crypto.randomUUID(),
      name: form.name,
      email: form.email,
      company: form.company,
      title: form.title,
      type: form.type,
      package: form.package,
      status: form.status,
      registeredAt: new Date().toISOString().slice(0, 10),
      orderId: nextOrderId(people),
      orderTotal: form.status === "Cancelled" ? 0 : packagePrice(form.package),
      tasks: [
        { label: "Complete registration", done: form.status === "Registered" },
        { label: "Book hotel", done: false },
        { label: "Build session schedule", done: false },
      ],
    };

    setPeople((current) => [created, ...current]);
    setAdding(false);
    setSelected(created);
  }

  return (
    <section className={styles.section} aria-labelledby="page-heading">
      <div className={styles.toolbar}>
        <div className={styles.copy}>
          <h2 id="page-heading">Attendees</h2>
          <p>
            Search and manage everyone registered for RainFocus Summit.
            Profiles, packages, and orders live in one record.
          </p>
        </div>
        <Button type="button" onClick={openCreate}>
          Add attendee
        </Button>
      </div>

      <div className={styles.filters}>
        <label className={styles.search}>
          <span className={styles.srOnly}>Search attendees</span>
          <input
            type="search"
            value={query}
            placeholder="Search name, email, or company"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label className={styles.filter}>
          <span className={styles.filterLabel}>Type</span>
          <select
            value={typeFilter}
            onChange={(event) => setTypeFilter(event.target.value)}
          >
            <option value="All">All types</option>
            {attendeeTypeNames.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.filter}>
          <span className={styles.filterLabel}>Package</span>
          <select
            value={packageFilter}
            onChange={(event) => setPackageFilter(event.target.value)}
          >
            <option value="All">All packages</option>
            {attendeePackageNames.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.filter}>
          <span className={styles.filterLabel}>Status</span>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All statuses</option>
            {registrationStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className={styles.count}>
        {filtered.length === people.length
          ? `${people.length} attendees`
          : `${filtered.length} of ${people.length} attendees`}
      </p>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Company</th>
              <th scope="col">Type</th>
              <th scope="col">Package</th>
              <th scope="col">Status</th>
              <th scope="col">Registered</th>
              <th scope="col">
                <span className={styles.srOnly}>Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td className={styles.empty} colSpan={7}>
                  No attendees match those filters.
                </td>
              </tr>
            ) : (
              filtered.map((person) => (
                <tr key={person.id}>
                  <th scope="row">
                    <span className={styles.name}>{person.name}</span>
                    <span className={styles.email}>{person.email}</span>
                  </th>
                  <td>{person.company}</td>
                  <td>{person.type}</td>
                  <td>{person.package}</td>
                  <td>
                    <span className={`${styles.chip} ${styles[chipTone(person.status)]}`}>
                      {person.status}
                    </span>
                  </td>
                  <td>{formatRegisteredDate(person.registeredAt)}</td>
                  <td className={styles.actions}>
                    <button
                      type="button"
                      className={styles.editLink}
                      onClick={() => setSelected(person)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal
        open={selected !== null}
        title={selected?.name ?? "Attendee"}
        size="wide"
        onClose={() => setSelected(null)}
        footer={
          <Button type="button" variant="secondary" onClick={() => setSelected(null)}>
            Close
          </Button>
        }
      >
        {selected ? <AttendeeProfile person={selected} /> : null}
      </Modal>

      <Modal
        open={adding}
        title="Add attendee"
        onClose={() => setAdding(false)}
        footer={
          <>
            <Button type="button" variant="secondary" onClick={() => setAdding(false)}>
              Cancel
            </Button>
            <Button type="submit" form="add-attendee-form">
              Save
            </Button>
          </>
        }
      >
        <form id="add-attendee-form" className={styles.form} onSubmit={onSubmit}>
          <Field label="Name" htmlFor="attendee-name">
            <input
              id="attendee-name"
              name="name"
              value={form.name}
              onChange={(event) => setField("name", event.target.value)}
              required
            />
          </Field>
          <Field label="Email" htmlFor="attendee-email">
            <input
              id="attendee-email"
              name="email"
              type="email"
              value={form.email}
              onChange={(event) => setField("email", event.target.value)}
              required
            />
          </Field>
          <Field label="Company" htmlFor="attendee-company">
            <input
              id="attendee-company"
              name="company"
              value={form.company}
              onChange={(event) => setField("company", event.target.value)}
              required
            />
          </Field>
          <Field label="Title" htmlFor="attendee-title">
            <input
              id="attendee-title"
              name="title"
              value={form.title}
              onChange={(event) => setField("title", event.target.value)}
            />
          </Field>
          <Field label="Attendee type" htmlFor="attendee-type">
            <select
              id="attendee-type"
              name="type"
              value={form.type}
              onChange={(event) => setField("type", event.target.value)}
            >
              {attendeeTypeNames.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Package" htmlFor="attendee-package">
            <select
              id="attendee-package"
              name="package"
              value={form.package}
              onChange={(event) => setField("package", event.target.value)}
            >
              {attendeePackageNames.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Status" htmlFor="attendee-status" className={styles.wide}>
            <select
              id="attendee-status"
              name="status"
              value={form.status}
              onChange={(event) =>
                setField("status", event.target.value as RegistrationStatus)
              }
            >
              {registrationStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </Field>
        </form>
      </Modal>
    </section>
  );
}

function AttendeeProfile({ person }: { person: Attendee }) {
  const doneCount = person.tasks.filter((task) => task.done).length;

  return (
    <div className={styles.profile}>
      <p className={styles.profileMeta}>
        {person.title ? `${person.title} · ` : ""}
        {person.company}
      </p>
      <p className={styles.profileEmail}>{person.email}</p>

      <dl className={styles.facts}>
        <div>
          <dt>Type</dt>
          <dd>{person.type}</dd>
        </div>
        <div>
          <dt>Package</dt>
          <dd>{person.package}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>
            <span className={`${styles.chip} ${styles[chipTone(person.status)]}`}>
              {person.status}
            </span>
          </dd>
        </div>
        <div>
          <dt>Registered</dt>
          <dd>{formatRegisteredDate(person.registeredAt)}</dd>
        </div>
      </dl>

      <div className={styles.order}>
        <h3>Order</h3>
        <p>
          {person.orderId} · {formatCurrency(person.orderTotal)}
        </p>
      </div>

      <div className={styles.tasks}>
        <h3>
          Tasks
          <span>
            {doneCount} of {person.tasks.length} complete
          </span>
        </h3>
        <ul>
          {person.tasks.map((task) => (
            <li key={task.label}>
              <span
                className={`${styles.taskMark} ${task.done ? styles.taskDone : ""}`}
                aria-hidden="true"
              />
              <span className={task.done ? styles.taskLabelDone : undefined}>
                {task.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
