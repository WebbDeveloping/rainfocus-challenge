"use client";

import { useState, type FormEvent } from "react";
import {
  discountPackageNames,
  discounts as initialDiscounts,
  formatAppliesTo,
  formatDiscountValue,
  type CodeStatus,
  type Discount,
  type DiscountKind,
} from "@/data/discounts";
import { formatShortDate, formatUses } from "@/lib/format";
import Button from "@/components/Button/Button";
import Field from "@/components/Field/Field";
import Modal from "@/components/Modal/Modal";
import styles from "@/components/CodeTable/CodeTable.module.scss";

type FormState = {
  code: string;
  description: string;
  kind: DiscountKind;
  value: string;
  appliesTo: string[];
  limit: string;
  startsAt: string;
  endsAt: string;
  status: CodeStatus;
};

const emptyForm: FormState = {
  code: "",
  description: "",
  kind: "Percent",
  value: "",
  appliesTo: [],
  limit: "",
  startsAt: "",
  endsAt: "",
  status: "Active",
};

function toForm(item: Discount): FormState {
  return {
    code: item.code,
    description: item.description,
    kind: item.kind,
    value: String(item.value),
    appliesTo: item.appliesTo,
    limit: item.limit == null ? "" : String(item.limit),
    startsAt: item.startsAt,
    endsAt: item.endsAt,
    status: item.status,
  };
}

function fromForm(form: FormState, id: string, used: number): Discount {
  const limitValue = form.limit.trim();

  return {
    id,
    code: form.code.trim().toUpperCase(),
    description: form.description,
    kind: form.kind,
    value: Number(form.value),
    appliesTo: form.appliesTo,
    used,
    limit: limitValue === "" ? null : Number(limitValue),
    startsAt: form.startsAt,
    endsAt: form.endsAt,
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

export default function Discounts() {
  const [codes, setCodes] = useState(initialDiscounts);
  const [draftId, setDraftId] = useState<string | "new" | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);

  const isOpen = draftId !== null;
  const isNew = draftId === "new";
  const editing = codes.find((item) => item.id === draftId);

  function openCreate() {
    setForm(emptyForm);
    setDraftId("new");
  }

  function openEdit(item: Discount) {
    setForm(toForm(item));
    setDraftId(item.id);
  }

  function close() {
    setDraftId(null);
  }

  function setField<Key extends keyof FormState>(key: Key, value: FormState[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function togglePackage(name: string) {
    setForm((current) => {
      const selected = current.appliesTo.includes(name)
        ? current.appliesTo.filter((item) => item !== name)
        : [...current.appliesTo, name];

      return { ...current, appliesTo: selected };
    });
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
          <h2 id="page-heading">Discounts</h2>
          <p>
            Set promotional, early-bird, and group codes, including which
            packages they apply to.
          </p>
        </div>
        <Button type="button" onClick={openCreate}>
          Add discount
        </Button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Code</th>
              <th scope="col">Amount</th>
              <th scope="col">Applies to</th>
              <th scope="col">Uses</th>
              <th scope="col">Dates</th>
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
                <td>{formatDiscountValue(item.kind, item.value)}</td>
                <td>{formatAppliesTo(item.appliesTo)}</td>
                <td>{formatUses(item.used, item.limit)}</td>
                <td>
                  {formatShortDate(item.startsAt)} – {formatShortDate(item.endsAt)}
                </td>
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
        title={isNew ? "Add discount" : "Edit discount"}
        size="wide"
        onClose={close}
        footer={
          <>
            <Button type="button" variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button type="submit" form="discount-form">
              Save
            </Button>
          </>
        }
      >
        <form id="discount-form" className={styles.form} onSubmit={onSubmit}>
          <Field label="Code" htmlFor="discount-code">
            <input
              id="discount-code"
              name="code"
              value={form.code}
              onChange={(event) => setField("code", event.target.value)}
              required
            />
          </Field>
          <Field label="Type" htmlFor="discount-kind">
            <select
              id="discount-kind"
              name="kind"
              value={form.kind}
              onChange={(event) => setField("kind", event.target.value as DiscountKind)}
            >
              <option value="Percent">Percent</option>
              <option value="Amount">Amount</option>
            </select>
          </Field>
          <Field label="Description" htmlFor="discount-description" className={styles.wide}>
            <textarea
              id="discount-description"
              name="description"
              value={form.description}
              onChange={(event) => setField("description", event.target.value)}
            />
          </Field>
          <Field
            label="Value"
            htmlFor="discount-value"
            hint={form.kind === "Percent" ? "Percent off, without the % sign." : "Dollar amount off."}
          >
            <input
              id="discount-value"
              name="value"
              type="number"
              min="0"
              step="1"
              value={form.value}
              onChange={(event) => setField("value", event.target.value)}
              required
            />
          </Field>
          <Field
            label="Use limit"
            htmlFor="discount-limit"
            hint={
              editing
                ? `${editing.used.toLocaleString()} already used. Leave blank for unlimited.`
                : "Leave blank for unlimited."
            }
          >
            <input
              id="discount-limit"
              name="limit"
              type="number"
              min="0"
              value={form.limit}
              onChange={(event) => setField("limit", event.target.value)}
            />
          </Field>
          <Field label="Starts" htmlFor="discount-starts">
            <input
              id="discount-starts"
              name="startsAt"
              type="date"
              value={form.startsAt}
              onChange={(event) => setField("startsAt", event.target.value)}
              required
            />
          </Field>
          <Field label="Ends" htmlFor="discount-ends">
            <input
              id="discount-ends"
              name="endsAt"
              type="date"
              value={form.endsAt}
              min={form.startsAt}
              onChange={(event) => setField("endsAt", event.target.value)}
              required
            />
          </Field>
          <Field label="Status" htmlFor="discount-status" className={styles.wide}>
            <select
              id="discount-status"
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
          <fieldset className={`${styles.fieldset} ${styles.wide}`}>
            <legend>Applies to</legend>
            <div className={styles.checks}>
              {discountPackageNames.map((name) => (
                <label key={name} className={styles.check}>
                  <input
                    type="checkbox"
                    checked={form.appliesTo.includes(name)}
                    onChange={() => togglePackage(name)}
                  />
                  {name}
                </label>
              ))}
            </div>
          </fieldset>
        </form>
      </Modal>
    </section>
  );
}
