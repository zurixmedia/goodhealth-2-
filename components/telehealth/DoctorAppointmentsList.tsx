"use client";

import { useState } from "react";
import { AppointmentMode, AppointmentStatus } from "@prisma/client";
import { Button } from "../ui/button";
import { TelehealthModal } from "./TelehealthModal";

export interface DoctorAppointmentItem {
  id: string;
  scheduledAt: Date | string;
  status: AppointmentStatus;
  mode: AppointmentMode;
  notes?: string | null;
  patient?: {
    user?: {
      name?: string | null;
    } | null;
  } | null;
}

export function DoctorAppointmentsList({
  appointments,
}: {
  appointments: DoctorAppointmentItem[];
}) {
  const [activeAppointmentId, setActiveAppointmentId] = useState<string | null>(null);

  return (
    <>
      <div className="gh-list-stack">
        {appointments.map((appointment) => {
          const isVirtual = appointment.mode === AppointmentMode.VIRTUAL;
          const isEligible =
            appointment.status === AppointmentStatus.CONFIRMED ||
            appointment.status === AppointmentStatus.UPCOMING ||
            appointment.status === AppointmentStatus.PENDING;

          return (
            <div key={appointment.id} className="gh-list-item flex-col sm:flex-row sm:items-center justify-between gap-3 p-4">
              <div>
                <strong>
                  {appointment.patient?.user?.name || "Unknown Patient"}
                </strong>
                <p className="text-xs text-slate-500">{appointment.notes || "Patient consultation"}</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="gh-list-item__meta text-right">
                  <time className="block text-xs font-medium">
                    {new Date(appointment.scheduledAt).toLocaleTimeString("en-US", {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </time>
                  <span className={`gh-badge ${getStatusBadgeColor(appointment.status)}`}>
                    {appointment.status}
                  </span>
                </div>

                {isVirtual && isEligible && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setActiveAppointmentId(appointment.id)}
                  >
                    Start Consultation
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {activeAppointmentId && (
        <TelehealthModal
          appointmentId={activeAppointmentId}
          isOpen={Boolean(activeAppointmentId)}
          onClose={() => setActiveAppointmentId(null)}
        />
      )}
    </>
  );
}

function getStatusBadgeColor(status: string): string {
  switch (status.toLowerCase()) {
    case "confirmed":
    case "upcoming":
      return "gh-badge--success";
    case "pending":
      return "gh-badge--warning";
    case "completed":
      return "gh-badge--neutral";
    case "cancelled":
      return "gh-badge--warning";
    default:
      return "gh-badge--neutral";
  }
}
