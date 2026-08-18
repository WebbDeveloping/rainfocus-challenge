import Image from "next/image";
import Link from "next/link";
import { images } from "@/data/assets";
import {
  experienceWorkflows,
  registrationWorkflows,
  settingItems,
} from "@/data/guide";
import WorkflowCard, {
  AddWorkflowCard,
} from "@/components/WorkflowCard/WorkflowCard";
import styles from "./AttendeeGuide.module.scss";

export default function AttendeeGuide() {
  return (
    <section className={styles.module} aria-labelledby="attendee-heading">
      <div className={styles.heading}>
        <Image
          src={images.personPortal}
          alt=""
          width={35}
          height={35}
          className={styles.headingIcon}
        />
        <h3 id="attendee-heading" className={styles.headingTitle}>
          Attendee
        </h3>
      </div>

      <div className={styles.step}>
        <h4 className={styles.stepLabel}>
          <span className={styles.stepIndex}>Step 1:</span> Base settings.
        </h4>
        <div className={styles.settingsRow}>
          {settingItems.map((item, index) => {
            const content = (
              <>
                <p className={styles.settingTitle}>{item.title}</p>
                <p className={styles.settingDescription}>{item.description}</p>
              </>
            );

            if (item.href) {
              return (
                <Link
                  key={`${item.title}-${index}`}
                  href={item.href}
                  className={`${styles.setting} ${styles.settingLink}`}
                >
                  {content}
                </Link>
              );
            }

            return (
              <div key={`${item.title}-${index}`} className={styles.setting}>
                {content}
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.step}>
        <h4 className={styles.stepLabel}>
          <span className={styles.stepIndex}>Step 2:</span> Build registration
          workflows.
        </h4>
        <div className={styles.cardGrid}>
          {registrationWorkflows.map((item) => (
            <WorkflowCard key={item.id} item={item} />
          ))}
          <AddWorkflowCard label="Add Registration Workflow" />
        </div>
      </div>

      <div className={styles.step}>
        <h4 className={styles.stepLabel}>
          <span className={styles.stepIndex}>Step 3:</span> Design
          post-registration experiences.
        </h4>
        <div className={styles.cardGrid}>
          {experienceWorkflows.map((item) => (
            <WorkflowCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
