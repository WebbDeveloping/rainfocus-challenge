import EventHeader from "@/components/EventHeader/EventHeader";
import AttendeeTypes from "@/components/AttendeeTypes/AttendeeTypes";
import PageFrame from "@/components/PageFrame/PageFrame";

export default function AttendeeTypesPage() {
  return (
    <PageFrame>
      <EventHeader />
      <AttendeeTypes />
    </PageFrame>
  );
}
