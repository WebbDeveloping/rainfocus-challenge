"use client";

import { useState, type FormEvent } from "react";
import { attendeeTypes } from "@/data/attendeeTypes";
import {
  packages as initialPackages,
  type EventPackage,
  type PackageStatus,
  type PackageVisibility,
} from "@/data/packages";
import { formatCurrency } from "@/lib/format";
import Button from "@/components/Button/Button";
import Field from "@/components/Field/Field";
import Modal from "@/components/Modal/Modal";
import styles from "./Packages.module.scss";

type FormState = {
  name: string;
  description: string;
  price: string;
  capacity: string;
  visibility: PackageVisibility;
  status: PackageStatus;
  includes: string;
  availableTo: string[];
};

const emptyForm: FormState = {
  name: "",
  description: "",
  price: "",
  capacity: "",
  visibility: "Public",
  status: "Active",
  includes: "",
  availableTo: [],
};

function toForm(item: EventPackage): FormState {
  return {
    name: item.name,
    description: item.description,
    price: String(item.price),
    capacity: item.capacity == null ? "" : String(item.capacity),
    visibility: item.visibility,
    status: item.status,
    includes: item.includes.join("\n"),
    availableTo: item.availableTo,
  };
}

function parseList(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function fromForm(form: FormState, id: string, sold: number): EventPackage {
  const capacityValue = form.capacity.trim();
  const priceValue = form.price.trim();

  return {
    id,
    name: form.name,
    description: form.description,
    price: priceValue === "" ? 0 : Number(priceValue),
    capacity: capacityValue === "" ? null : Number(capacityValue),
    sold,
    visibility: form.visibility,
    status: form.status,
    includes: parseList(form.includes),
    availableTo: form.availableTo,
  };
}

function formatCapacity(item: EventPackage) {
  if (item.capacity == null) {
    return `${item.sold.toLocaleString()} / Unlimited`;
  }

  return `${item.sold.toLocaleString()} / ${item.capacity.toLocaleString()}`;
}

function includesSummary(items: string[]) {
  if (items.length === 0) {
    return "—";
  }

  if (items.length <= 2) {
    return items.join(", ");
  }

  return `${items.slice(0, 2).join(", ")} +${items.length - 2}`;
}

export default function Packages() {
  const [catalog, setCatalog] = useState(initialPackages);
  const [draftId, setDraftId] = useState<string | "new" | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);

  const isOpen = draftId !== null;
  const isNew = draftId === "new";
  const editing = catalog.find((item) => item.id === draftId);

  function openCreate() {
    setForm(emptyForm);
    setDraftId("new");
  }

  function openEdit(item: EventPackage) {
    setForm(toForm(item));
    setDraftId(item.id);
  }

  function close() {
    setDraftId(null);
  }

  function setField<Key extends keyof FormState>(key: Key, value: FormState[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function toggleType(type: string) {
    setForm((current) => {
      const selected = current.availableTo.includes(type)
        ? current.availableTo.filter((item) => item !== type)
        : [...current.availableTo, type];

      return { ...current, availableTo: selected };
    });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isNew) {
      setCatalog((current) => [...current, fromForm(form, crypto.randomUUID(), 0)]);
    } else if (draftId) {
      setCatalog((current) =>
        current.map((item) =>
          item.id === draftId ? fromForm(form, item.id, item.sold) : item,
        ),
      );
    }

    close();
  }

  return (
    <section className={styles.section} aria-labelledby="page-heading">
      <div className={styles.toolbar}>
        <div className={styles.copy}>
          <h2 id="page-heading">Packages</h2>
          <p>
            Create the passes people can buy or claim — conference, expo,
            virtual, and add-ons — including price, capacity, and who can
            purchase them.
          </p>
        </div>
        <Button type="button" onClick={openCreate}>
          Add package
        </Button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Price</th>
              <th scope="col">Sold / capacity</th>
              <th scope="col">Includes</th>
              <th scope="col">Visibility</th>
              <th scope="col">Status</th>
              <th scope="col">
                <span className={styles.srOnly}>Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {catalog.map((item) => (
              <tr key={item.id}>
                <th scope="row">
                  <span className={styles.name}>{item.name}</span>
                  <span className={styles.summary}>{item.description}</span>
                </th>
                <td>{formatCurrency(item.price)}</td>
                <td>{formatCapacity(item)}</td>
                <td>{includesSummary(item.includes)}</td>
                <td>
                  <span
                    className={`${styles.chip} ${item.visibility === "Public" ? styles.public : styles.muted}`}
                  >
                    {item.visibility}
                  </span>
                </td>
                <td>
                  <span
                    className={`${styles.chip} ${statusTone(item.status)}`}
                  >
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
        title={isNew ? "Add package" : "Edit package"}
        size="wide"
        onClose={close}
        footer={
          <>
            <Button type="button" variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button type="submit" form="package-form">
              Save
            </Button>
          </>
        }
      >
        <form id="package-form" className={styles.form} onSubmit={onSubmit}>
          <Field label="Name" htmlFor="package-name">
            <input
              id="package-name"
              name="name"
              value={form.name}
              onChange={(event) => setField("name", event.target.value)}
              required
            />
          </Field>
          <Field label="Price" htmlFor="package-price" hint="Use 0 for complimentary.">
            <input
              id="package-price"
              name="price"
              type="number"
              min="0"
              step="1"
              value={form.price}
              onChange={(event) => setField("price", event.target.value)}
              required
            />
          </Field>
          <Field label="Description" htmlFor="package-description" className={styles.wide}>
            <textarea
              id="package-description"
              name="description"
              value={form.description}
              onChange={(event) => setField("description", event.target.value)}
            />
          </Field>
          <Field
            label="Capacity"
            htmlFor="package-capacity"
            hint={
              editing
                ? `${editing.sold.toLocaleString()} already sold. Leave blank for unlimited.`
                : "Leave blank for unlimited."
            }
          >
            <input
              id="package-capacity"
              name="capacity"
              type="number"
              min="0"
              value={form.capacity}
              onChange={(event) => setField("capacity", event.target.value)}
            />
          </Field>
          <Field label="Visibility" htmlFor="package-visibility">
            <select
              id="package-visibility"
              name="visibility"
              value={form.visibility}
              onChange={(event) =>
                setField("visibility", event.target.value as PackageVisibility)
              }
            >
              <option value="Public">Public</option>
              <option value="Hidden">Hidden</option>
            </select>
          </Field>
          <Field label="Status" htmlFor="package-status">
            <select
              id="package-status"
              name="status"
              value={form.status}
              onChange={(event) => setField("status", event.target.value as PackageStatus)}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Sold out">Sold out</option>
            </select>
          </Field>
          <Field
            label="Includes"
            htmlFor="package-includes"
            className={styles.wide}
            hint="One inclusion per line."
          >
            <textarea
              id="package-includes"
              name="includes"
              value={form.includes}
              onChange={(event) => setField("includes", event.target.value)}
            />
          </Field>
          <fieldset className={`${styles.fieldset} ${styles.wide}`}>
            <legend>Available to</legend>
            <div className={styles.checks}>
              {attendeeTypes.map((type) => (
                <label key={type.id} className={styles.check}>
                  <input
                    type="checkbox"
                    checked={form.availableTo.includes(type.name)}
                    onChange={() => toggleType(type.name)}
                  />
                  {type.name}
                </label>
              ))}
            </div>
          </fieldset>
        </form>
      </Modal>
    </section>
  );
}

function statusTone(status: PackageStatus) {
  if (status === "Active") {
    return styles.active;
  }

  if (status === "Sold out") {
    return styles.soldOut;
  }

  return styles.muted;
}
