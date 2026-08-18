import EventHeader from "@/components/EventHeader/EventHeader";
import PageFrame, { PageIntro } from "@/components/PageFrame/PageFrame";

type PlaceholderPageProps = {
  title: string;
  description: string;
};

export default function PlaceholderPage({
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <PageFrame>
      <EventHeader />
      <PageIntro title={title}>
        <p>{description}</p>
      </PageIntro>
    </PageFrame>
  );
}
