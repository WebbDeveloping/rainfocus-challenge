import styles from "./PageFrame.module.scss";

type PageFrameProps = {
  children: React.ReactNode;
};

export default function PageFrame({ children }: PageFrameProps) {
  return <main className={styles.page}>{children}</main>;
}

type PageIntroProps = {
  title: string;
  children: React.ReactNode;
};

export function PageIntro({ title, children }: PageIntroProps) {
  return (
    <section className={styles.intro} aria-labelledby="page-heading">
      <h2 id="page-heading">{title}</h2>
      {children}
    </section>
  );
}
