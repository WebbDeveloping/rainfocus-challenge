"use client";

import { useState, type FormEvent } from "react";
import { attendeeTypes } from "@/data/attendeeTypes";
import { packages } from "@/data/packages";
import {
  regCodes as initialCodes,
  type CodeStatus,
  type RegCode,
} from "@/data/regCodes";
import { formatShortDate, formatUses } from "@/lib/format";
import Button from "@/components/Button/Button";
import Field from "@/components/Field/Field";
import Modal from "@/components/Modal/Modal";
import styles from "@/components/CodeTable/CodeTable.module.scss";

type FormState = {
  code: string;
  description: string;
  type: string;
  packageName: string;
  limit: string;
  expiresAt: string;
  status: CodeStatus;
};

const emptyForm: FormState = {
  code: "",
  description: "",
  type: attendeeTypes[0].name,
  packageName: "",
  limit: "",
  expiresAt: "",
  status: "Active",
};

function toForm(item: RegCode): FormState {
  return {
    code: item.code,
    description: item.description,
    type: item.type,
    packageName: item.packageName ?? "",
    limit: item.limit == null ? "" : String(item.limit),
    expiresAt: item.expiresAt ?? "",
    status: item.status,
  };
}

function fromForm(form: FormState, id: string, used: number): RegCode {
  const limitValue = form.limit.trim();

  return {
    id,
    code: form.code.trim().toUpperCase(),
    description: form.description,
    type: form.type,
    packageName: form.packageName === "" ? null : form.packageName,
    used,
    limit: limitValue === "" ? null : Number(limitValue),
    expiresAt: form.expiresAt === "" ? null : form.expiresAt,
    status: form.status,
  };
}

function statusClass(status: CodeStatus) {
  if (status === "Active") {
    return styles.active;
  }

  if (status === "Scheduled") {
    return styles.scheduled;
  }

  if (status === "Expired") {
    return styles.expired;
  }

  return styles.muted;
}

export default function RegCodes() {
  const [codes, setCodes] = useState(initialCodes);
  const [draftId, setDraftId] = useState<string | "new" | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);

  const isOpen = draftId !== null;
  const isNew = draftId === "new";
  const editing = codes.find((item) => item.id === draftId);

  function openCreate() {
    setForm(emptyForm);
    setDraftId("new");
  }

  function openEdit(item: RegCode) {
    setForm(toForm(item));
    setDraftId(item.id);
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
      setCodes((current) => [...current, fromForm(form, crypto.randomUUID(), 0)]);
    } else if (draftId) {
      setCodes((current) =>
        current.map((item) =>
          item.id === draftId ? fromForm(form, item.id, item.used) : item,
        ),
      );
    }

    close();
  }

  return (
    <section className={styles.section} aria-labelledby="page-heading">
      <div className={styles.toolbar}>
        <div className={styles.copy}>
          <h2 id="page-heading">Reg codes</h2>
          <p>
            Issue invite and allotment codes that unlock a type, package, or
            hidden registration path.
          </p>
        </div>
        <Button type="button" onClick={openCreate}>
          Add reg code
        </Button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Code</th>
              <th scope="col">Unlocks</th>
              <th scope="col">Package</th>
              <th scope="col">Uses</th>
              <th scope="col">Expires</th>
              <th scope="col">Status</th>
              <th scope="col">
                <span className={styles.srOnly}>Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {codes.map((item) => (
              <tr key={item.id}>
                <th scope="row">
                  <span className={styles.code}>{item.code}</span>
                  <span className={styles.summary}>{item.description}</span>
                </th>
                <td>{item.type}</td>
                <td>{item.packageName ?? "—"}</td>
                <td>{formatUses(item.used, item.limit)}</td>
                <td>{item.expiresAt ? formatShortDate(item.expiresAt) : "None"}</td>
                <td>
                  <span className={`${styles.chip} ${statusClass(item.status)}`}>
                    {item.status}
                  </span>
                </td>
                <td className={styles.actions}>
                  <button
                    type="button"
                    className={styles.editLink}
                    onClick={() => openEdit(item)}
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
        title={isNew ? "Add reg code" : "Edit reg code"}
        onClose={close}
        footer={
          <>
            <Button type="button" variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button type="submit" form="reg-code-form">
              Save
            </Button>
          </>
        }
      >
        <form id="reg-code-form" className={styles.form} onSubmit={onSubmit}>
          <Field label="Code" htmlFor="reg-code">
            <input
              id="reg-code"
              name="code"
              value={form.code}
              onChange={(event) => setField("code", event.target.value)}
              required
            />
          </Field>
          <Field label="Unlocks type" htmlFor="reg-type">
            <select
              id="reg-type"
              name="type"
              value={form.type}
              onChange={(event) => setField("type", event.target.value)}
            >
              {attendeeTypes.map((type) => (
                <option key={type.id} value={type.name}>
                  {type.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Description" htmlFor="reg-description" className={styles.wide}>
            <textarea
              id="reg-description"
              name="description"
              value={form.description}
              onChange={(event) => setField("description", event.target.value)}
            />
          </Field>
          <Field label="Package" htmlFor="reg-package">
            <select
              id="reg-package"
              name="packageName"
              value={form.packageName}
              onChange={(event) => setField("packageName", event.target.value)}
            >
              <option value="">Any package</option>
              {packages.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </Field>
          <Field
            label="Use limit"
            htmlFor="reg-limit"
            hint={
              editing
                ? `${editing.used.toLocaleString()} already used. Leave blank for unlimited.`
                : "Leave blank for unlimited."
            }
          >
            <input
              id="reg-limit"
              name="limit"
              type="number"
              min="0"
              value={form.limit}
              onChange={(event) => setField("limit", event.target.value)}
            />
          </Field>
          <Field label="Expires" htmlFor="reg-expires" hint="Leave blank for no expiration.">
            <input
              id="reg-expires"
              name="expiresAt"
              type="date"
              value={form.expiresAt}
              onChange={(event) => setField("expiresAt", event.target.value)}
            />
          </Field>
          <Field label="Status" htmlFor="reg-status">
            <select
              id="reg-status"
              name="status"
              value={form.status}
              onChange={(event) => setField("status", event.target.value as CodeStatus)}
            >
              <option value="Active">Active</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Expired">Expired</option>
              <option value="Exhausted">Exhausted</option>
            </select>
          </Field>
        </form>
      </Modal>
    </section>
  );
}
