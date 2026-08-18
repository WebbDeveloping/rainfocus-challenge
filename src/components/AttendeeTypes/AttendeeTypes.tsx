"use client";

import { useState, type FormEvent } from "react";
import {
  attendeeTypes as initialTypes,
  packageOptions,
  workflowOptions,
  type AttendeeStatus,
  type AttendeeType,
  type AttendeeVisibility,
} from "@/data/attendeeTypes";
import Button from "@/components/Button/Button";
import Field from "@/components/Field/Field";
import Modal from "@/components/Modal/Modal";
import styles from "./AttendeeTypes.module.scss";

type FormState = {
  name: string;
  publicLabel: string;
  description: string;
  capacity: string;
  defaultPackage: string;
  visibility: AttendeeVisibility;
  status: AttendeeStatus;
  workflow: string;
};

const emptyForm: FormState = {
  name: "",
  publicLabel: "",
  description: "",
  capacity: "",
  defaultPackage: packageOptions[0],
  visibility: "Public",
  status: "Active",
  workflow: workflowOptions[0],
};

function toForm(type: AttendeeType): FormState {
  return {
    name: type.name,
    publicLabel: type.publicLabel,
    description: type.description,
    capacity: type.capacity == null ? "" : String(type.capacity),
    defaultPackage: type.defaultPackage,
    visibility: type.visibility,
    status: type.status,
    workflow: type.workflow,
  };
}

function fromForm(form: FormState, id: string): AttendeeType {
  const capacityValue = form.capacity.trim();

  return {
    id,
    name: form.name,
    publicLabel: form.publicLabel,
    description: form.description,
    capacity: capacityValue === "" ? null : Number(capacityValue),
    defaultPackage: form.defaultPackage,
    visibility: form.visibility,
    status: form.status,
    workflow: form.workflow,
  };
}

export default function AttendeeTypes() {
  const [types, setTypes] = useState(initialTypes);
  const [draftId, setDraftId] = useState<string | "new" | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);

  const isOpen = draftId !== null;
  const isNew = draftId === "new";

  function openCreate() {
    setForm(emptyForm);
    setDraftId("new");
  }

  function openEdit(type: AttendeeType) {
    setForm(toForm(type));
    setDraftId(type.id);
  }

  function close() {
    setDraftId(null);
  }

  function setField<Key extends keyof FormState>(key: Key, value: FormState[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isNew) {
      setTypes((current) => [...current, fromForm(form, crypto.randomUUID())]);
    } else if (draftId) {
      setTypes((current) =>
        current.map((type) => (type.id === draftId ? fromForm(form, type.id) : type)),
      );
    }

    close();
  }

  return (
    <section className={styles.section} aria-labelledby="page-heading">
      <div className={styles.toolbar}>
        <div className={styles.copy}>
          <h2 id="page-heading">Attendee types</h2>
          <p>
            Define who can register and what they can access. Types control
            forms, packages, and which registration workflow people follow.
          </p>
        </div>
        <Button type="button" onClick={openCreate}>
          Add attendee type
        </Button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Public label</th>
              <th scope="col">Capacity</th>
              <th scope="col">Default package</th>
              <th scope="col">Visibility</th>
              <th scope="col">Status</th>
              <th scope="col">
                <span className={styles.srOnly}>Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {types.map((type) => (
              <tr key={type.id}>
                <th scope="row">{type.name}</th>
                <td>{type.publicLabel}</td>
                <td>{type.capacity == null ? "Unlimited" : type.capacity.toLocaleString()}</td>
                <td>{type.defaultPackage}</td>
                <td>
                  <StatusChip tone={type.visibility === "Public" ? "public" : "muted"}>
                    {type.visibility}
                  </StatusChip>
                </td>
                <td>
                  <StatusChip tone={type.status === "Active" ? "active" : "muted"}>
                    {type.status}
                  </StatusChip>
                </td>
                <td className={styles.actions}>
                  <button
                    type="button"
                    className={styles.editLink}
                    onClick={() => openEdit(type)}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={isOpen}
        title={isNew ? "Add attendee type" : "Edit attendee type"}
        onClose={close}
        footer={
          <>
            <Button type="button" variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button type="submit" form="attendee-type-form">
              Save
            </Button>
          </>
        }
      >
        <form id="attendee-type-form" className={styles.form} onSubmit={onSubmit}>
          <Field label="Name" htmlFor="type-name">
            <input
              id="type-name"
              name="name"
              value={form.name}
              onChange={(event) => setField("name", event.target.value)}
              required
            />
          </Field>
          <Field label="Public label" htmlFor="type-label">
            <input
              id="type-label"
              name="publicLabel"
              value={form.publicLabel}
              onChange={(event) => setField("publicLabel", event.target.value)}
              required
            />
          </Field>
          <Field label="Description" htmlFor="type-description" className={styles.wide}>
            <textarea
              id="type-description"
              name="description"
              value={form.description}
              onChange={(event) => setField("description", event.target.value)}
            />
          </Field>
          <Field
            label="Capacity"
            htmlFor="type-capacity"
            hint="Leave blank for unlimited."
          >
            <input
              id="type-capacity"
              name="capacity"
              type="number"
              min="0"
              value={form.capacity}
              onChange={(event) => setField("capacity", event.target.value)}
            />
          </Field>
          <Field label="Default package" htmlFor="type-package">
            <select
              id="type-package"
              name="defaultPackage"
              value={form.defaultPackage}
              onChange={(event) => setField("defaultPackage", event.target.value)}
            >
              {packageOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Registration workflow" htmlFor="type-workflow">
            <select
              id="type-workflow"
              name="workflow"
              value={form.workflow}
              onChange={(event) => setField("workflow", event.target.value)}
            >
              {workflowOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Visibility" htmlFor="type-visibility">
            <select
              id="type-visibility"
              name="visibility"
              value={form.visibility}
              onChange={(event) =>
                setField("visibility", event.target.value as AttendeeVisibility)
              }
            >
              <option value="Public">Public</option>
              <option value="Hidden">Hidden</option>
            </select>
          </Field>
          <Field label="Status" htmlFor="type-status">
            <select
              id="type-status"
              name="status"
              value={form.status}
              onChange={(event) => setField("status", event.target.value as AttendeeStatus)}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </Field>
        </form>
      </Modal>
    </section>
  );
}

function StatusChip({
  tone,
  children,
}: {
  tone: "active" | "public" | "muted";
  children: React.ReactNode;
}) {
  return <span className={`${styles.chip} ${styles[tone]}`}>{children}</span>;
}
