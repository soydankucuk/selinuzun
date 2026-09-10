"use client";

import { useMemo, useState } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { AdminAppointment, AppointmentStatus } from "@/lib/data/appointments";

import { AppointmentCard } from "./appointment-card";

const TABS: { value: AppointmentStatus; label: string }[] = [
  { value: "pending", label: "Bekleyen" },
  { value: "approved", label: "Onaylanan" },
  { value: "completed", label: "Tamamlanan" },
  { value: "rejected", label: "Reddedilen" },
];

export function AppointmentsBoard({ appointments }: { appointments: AdminAppointment[] }) {
  const [activeTab, setActiveTab] = useState<AppointmentStatus>("pending");

  const grouped = useMemo(() => {
    const groups: Record<AppointmentStatus, AdminAppointment[]> = {
      pending: [],
      approved: [],
      completed: [],
      rejected: [],
    };
    for (const appointment of appointments) {
      groups[appointment.status].push(appointment);
    }
    return groups;
  }, [appointments]);

  return (
    <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as AppointmentStatus)}>
      <TabsList>
        {TABS.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
            <span className="ml-1 text-xs text-muted-foreground">
              ({grouped[tab.value].length})
            </span>
          </TabsTrigger>
        ))}
      </TabsList>

      {TABS.map((tab) => (
        <TabsContent key={tab.value} value={tab.value} className="mt-6">
          {grouped[tab.value].length === 0 ? (
            <p className="rounded-2xl bg-muted/50 px-5 py-8 text-center text-sm text-muted-foreground">
              Bu kategoride randevu bulunmuyor.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {grouped[tab.value].map((appointment) => (
                <AppointmentCard key={appointment.id} appointment={appointment} />
              ))}
            </div>
          )}
        </TabsContent>
      ))}
    </Tabs>
  );
}
