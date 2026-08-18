import EventHeader from "@/components/EventHeader/EventHeader";
import AttendeeGuide from "@/components/AttendeeGuide/AttendeeGuide";
import PageFrame, { PageIntro } from "@/components/PageFrame/PageFrame";
import { guide } from "@/data/guide";

export default function Home() {
  return (
    <PageFrame>
      <EventHeader />
      <PageIntro title={guide.title}>
        <p>{guide.description}</p>
      </PageIntro>
      <AttendeeGuide />
    </PageFrame>
  );
}
