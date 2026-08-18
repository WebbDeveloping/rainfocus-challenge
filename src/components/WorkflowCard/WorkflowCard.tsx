import { images } from "@/data/assets";
import type { WorkflowItem } from "@/data/guide";
import styles from "./WorkflowCard.module.scss";

const icons = {
  logicArrow: { src: images.logicArrow, width: 15, height: 17 },
  computer: { src: images.computer, width: 24, height: 16 },
  addCircle: { src: images.addCircle, width: 20, height: 20 },
} as const;

type WorkflowCardProps = {
  item: WorkflowItem;
};

export default function WorkflowCard({ item }: WorkflowCardProps) {
  const icon = icons[item.icon];

  return (
    <a href={`#${item.id}`} className={styles.card}>
      <div className={styles.header}>
        <span className={styles.icon} aria-hidden="true">
          <img src={icon.src} alt="" width={icon.width} height={icon.height} />
        </span>
        <p className={styles.title}>{item.title}</p>
      </div>
      <p className={styles.description}>{item.description}</p>
    </a>
  );
}

type AddWorkflowCardProps = {
  label: string;
};

export function AddWorkflowCard({ label }: AddWorkflowCardProps) {
  const icon = icons.addCircle;

  return (
    <a href="#add-registration-workflow" className={`${styles.card} ${styles.add}`}>
      <span className={styles.icon} aria-hidden="true">
        <img src={icon.src} alt="" width={icon.width} height={icon.height} />
      </span>
      <p className={styles.addLabel}>{label}</p>
    </a>
  );
}
