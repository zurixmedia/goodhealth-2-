"use client";

import { useEffect, useState } from "react";
import { PreCallDeviceCheck } from "./PreCallDeviceCheck";
import { VideoRoom } from "./VideoRoom";
import { Button } from "../ui/button";

export interface TelehealthModalProps {
  appointmentId: string;
  isOpen: boolean;
  onClose: () => void;
}

export interface SessionResponse {
  isConfigured: boolean;
  appointmentId: string;
  roomUrl: string | null;
  token: string | null;
  role: "PATIENT" | "DOCTOR";
  scheduledAt: string;
  patientName: string;
  doctorName: string;
  message?: string;
  error?: string;
}

export function TelehealthModal({
  appointmentId,
  isOpen,
  onClose,
}: TelehealthModalProps) {
  const [step, setStep] = useState<"loading" | "precall" | "incall" | "error">(
    "loading",
  );
  const [sessionData, setSessionData] = useState<SessionResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen || !appointmentId) return;

    let isMounted = true;

    async function fetchSession() {
      try {
        setStep("loading");
        setErrorMessage(null);

        const res = await fetch(
          `/api/telehealth/session?appointmentId=${encodeURIComponent(appointmentId)}`,
        );
        const data: SessionResponse = await res.json();

        if (!isMounted) return;

        if (!res.ok || data.error) {
          setErrorMessage(
            data.error || "Failed to authorize telehealth session.",
          );
          setStep("error");
          return;
        }

        setSessionData(data);

        if (!data.isConfigured) {
          setErrorMessage(
            data.message ||
              "Daily provider credentials (DAILY_API_KEY / DAILY_DOMAIN) are not configured in server environment.",
          );
          setStep("error");
          return;
        }

        setStep("precall");
      } catch {
        if (!isMounted) return;
        setErrorMessage("Network error connecting to telehealth service.");
        setStep("error");
      }
    }

    fetchSession();

    return () => {
      isMounted = false;
    };
  }, [isOpen, appointmentId]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      {step === "loading" && (
        <div className="bg-white dark:bg-slate-900 rounded-xl p-8 max-w-sm w-full text-center shadow-2xl border border-slate-200 dark:border-slate-800">
          <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Verifying Consultation Access...
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Validating appointment ownership and join window
          </p>
        </div>
      )}

      {step === "error" && (
        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 text-red-600 dark:text-red-400 mb-3">
            <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-950 flex items-center justify-center font-bold text-base">
              !
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Consultation Unavailable
            </h3>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
            {errorMessage || "Unable to join virtual consultation."}
          </p>
          <div className="flex justify-end">
            <Button variant="secondary" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      )}

      {step === "precall" && sessionData && (
        <PreCallDeviceCheck
          participantRole={sessionData.role}
          otherParticipantName={
            sessionData.role === "DOCTOR"
              ? sessionData.patientName
              : sessionData.doctorName
          }
          onJoin={() => setStep("incall")}
          onCancel={onClose}
        />
      )}

      {step === "incall" && sessionData && sessionData.roomUrl && sessionData.token && (
        <div className="w-full max-w-5xl h-[85vh]">
          <VideoRoom
            roomUrl={sessionData.roomUrl}
            token={sessionData.token}
            role={sessionData.role}
            patientName={sessionData.patientName}
            doctorName={sessionData.doctorName}
            onEndCall={onClose}
          />
        </div>
      )}
    </div>
  );
}
