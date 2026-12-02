"use client";

import { AgendaStrip } from "@/components/AgendaStrip";
import { DispatchBoard } from "@/components/DispatchBoard";
import { useSchedule } from "@/components/ScheduleContext";

export function FocusPage() {
  // The shell polls /api/schedule once for the whole app; wait for it before rendering.
  const { loaded } = useSchedule();

  if (!loaded) return null;

  // One board at every width, so its filters and polling aren't doubled.
  // Desktop: meetings in a sticky side column, the board takes the rest.
  // Narrow (phone, or a desktop window squeezed flat): the board full width;
  // meetings live on the Meetings tab there. MobileCapture is unmounted for now
  // (not in use); the component stays in the repo.
  return (
    <div className="mx-auto max-w-6xl pt-2 pb-6 grid gap-6 lg:grid-cols-3">
      <aside className="hidden lg:block lg:col-span-1 lg:sticky lg:top-4 lg:self-start">
        <AgendaStrip mode="strip" />
      </aside>
      <div className="min-w-0 lg:col-span-2">
        <DispatchBoard />
      </div>
    </div>
  );
}
