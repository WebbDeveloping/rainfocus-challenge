import EventHeader from "@/components/EventHeader/EventHeader";
import Attendees from "@/components/Attendees/Attendees";
import PageFrame from "@/components/PageFrame/PageFrame";

export default function AttendeesPage() {
  return (
    <PageFrame>
      <EventHeader />
      <Attendees />
    </PageFrame>
  );
}
