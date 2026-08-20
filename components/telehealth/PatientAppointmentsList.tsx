"use client";

import { useState } from "react";
import { AppointmentMode, AppointmentStatus } from "@prisma/client";
import { Button } from "../ui/button";
import { TelehealthModal } from "./TelehealthModal";

export interface PatientAppointmentItem {
  id: string;
  scheduledAt: Date | string;
  status: AppointmentStatus;
  mode: AppointmentMode;
  notes?: string | null;
  doctor?: {
    user?: {
      name?: string | null;
    } | null;
  } | null;
  hospital?: {
    name?: string | null;
  } | null;
}

export function PatientAppointmentsList({
  appointments,
}: {
  appointments: PatientAppointmentItem[];
}) {
  const [activeAppointmentId, setActiveAppointmentId] = useState<string | null>(null);

  return (
    <>
      <div className="gh-card-list">
        {appointments.map((appointment) => {
          const isVirtual = appointment.mode === AppointmentMode.VIRTUAL;
          const isEligible =
            appointment.status === AppointmentStatus.CONFIRMED ||
            appointment.status === AppointmentStatus.UPCOMING ||
            appointment.status === AppointmentStatus.PENDING;

          return (
            <article key={appointment.id} className="gh-card gh-card--appointment">
              <div className="gh-card__header">
                <div>
                  <h3>{appointment.doctor?.user?.name ?? "Dr. Unknown"}</h3>
                  <p className="gh-text--muted">
                    {appointment.hospital?.name ?? "GoodHealth Virtual Clinic"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`gh-badge ${isVirtual ? "gh-badge--info" : "gh-badge--neutral"}`}>
                    {isVirtual ? "Virtual Call" : "In Person"}
                  </span>
                  <span className={`gh-badge gh-badge--${getStatusBadgeClass(appointment.status)}`}>
                    {appointment.status}
                  </span>
                </div>
              </div>

              <div className="gh-card__content">
                <p>
                  <strong>Scheduled:</strong>{" "}
                  {new Date(appointment.scheduledAt).toLocaleString()}
                </p>
                {appointment.notes && (
                  <p>
                    <strong>Notes:</strong> {appointment.notes}
                  </p>
                )}
              </div>

              {isVirtual && isEligible && (
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setActiveAppointmentId(appointment.id)}
                  >
                    Join Video Consultation
                  </Button>
                </div>
              )}
            </article>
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

function getStatusBadgeClass(status: string): string {
  switch (status) {
    case "CONFIRMED":
    case "UPCOMING":
      return "success";
    case "COMPLETED":
      return "neutral";
    case "CANCELLED":
      return "danger";
    default:
      return "warning";
  }
}
