"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { event as defaultEvent, type EventRecord } from "@/data/event";

type EventContextValue = {
  event: EventRecord;
  updateEvent: (patch: Partial<EventRecord>) => void;
};

const EventContext = createContext<EventContextValue | null>(null);

export function EventProvider({ children }: { children: ReactNode }) {
  const [event, setEvent] = useState(defaultEvent);

  const value = useMemo(
    () => ({
      event,
      updateEvent: (patch: Partial<EventRecord>) => {
        setEvent((current) => ({ ...current, ...patch }));
      },
    }),
    [event],
  );

  return <EventContext.Provider value={value}>{children}</EventContext.Provider>;
}

export function useEvent() {
  const value = useContext(EventContext);

  if (!value) {
    throw new Error("useEvent must be used within EventProvider");
  }

  return value;
}
