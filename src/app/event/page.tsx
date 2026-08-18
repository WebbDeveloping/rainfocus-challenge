import EventHeader from "@/components/EventHeader/EventHeader";
import EventForm from "@/components/EventForm/EventForm";
import PageFrame, { PageIntro } from "@/components/PageFrame/PageFrame";

export default function EventPage() {
  return (
    <PageFrame>
      <EventHeader showEdit={false} />
      <PageIntro title="Event settings">
        <p>Update the details attendees and planners see for this event.</p>
      </PageIntro>
      <EventForm />
    </PageFrame>
  );
}
