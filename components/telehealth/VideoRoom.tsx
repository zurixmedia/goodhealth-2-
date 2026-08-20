"use client";

import { useEffect, useRef, useState } from "react";
import DailyIframe, { DailyCall, DailyParticipant } from "@daily-co/daily-js";
import { Button } from "../ui/button";

export interface VideoRoomProps {
  roomUrl: string;
  token: string;
  role: "PATIENT" | "DOCTOR";
  patientName: string;
  doctorName: string;
  onEndCall: () => void;
}

export function VideoRoom({
  roomUrl,
  token,
  role,
  patientName,
  doctorName,
  onEndCall,
}: VideoRoomProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const callObjectRef = useRef<DailyCall | null>(null);

  const [callState, setCallState] = useState<"joining" | "joined" | "reconnecting" | "ended">("joining");
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [remoteParticipant, setRemoteParticipant] = useState<DailyParticipant | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function initDailyCall() {
      try {
        if (!containerRef.current) return;

        // Initialize Daily call object
        const callObj = DailyIframe.createCallObject({
          audioSource: true,
          videoSource: true,
        });

        callObjectRef.current = callObj;

        // Set up event listeners
        callObj.on("joining-meeting", () => {
          if (isMounted) setCallState("joining");
        });

        callObj.on("joined-meeting", () => {
          if (isMounted) setCallState("joined");
        });

        callObj.on("left-meeting", () => {
          if (isMounted) {
            setCallState("ended");
            onEndCall();
          }
        });

        callObj.on("participant-joined", (evt) => {
          if (isMounted && evt?.participant && !evt.participant.local) {
            setRemoteParticipant(evt.participant);
          }
        });

        callObj.on("participant-left", (evt) => {
          if (isMounted && evt?.participant && !evt.participant.local) {
            setRemoteParticipant(null);
          }
        });

        callObj.on("network-quality-change", (evt) => {
          if (isMounted && evt?.threshold === "low") {
            setCallState("reconnecting");
          } else if (isMounted) {
            setCallState("joined");
          }
        });

        callObj.on("error", (evt) => {
          if (isMounted) {
            setErrorMessage(`Daily connection error: ${evt?.errorMsg || "Unknown error"}`);
          }
        });

        // Join Daily room
        await callObj.join({ url: roomUrl, token });
      } catch (err) {
        if (isMounted) {
          const msg = err instanceof Error ? err.message : "Failed to join video room.";
          setErrorMessage(msg);
        }
      }
    }

    initDailyCall();

    return () => {
      isMounted = false;
      if (callObjectRef.current) {
        callObjectRef.current.leave().catch(() => {});
        callObjectRef.current.destroy().catch(() => {});
        callObjectRef.current = null;
      }
    };
  }, [roomUrl, token, onEndCall]);

  const toggleAudio = () => {
    if (callObjectRef.current) {
      callObjectRef.current.setLocalAudio(!isMicOn);
      setIsMicOn(!isMicOn);
    }
  };

  const toggleVideo = () => {
    if (callObjectRef.current) {
      callObjectRef.current.setLocalVideo(!isCameraOn);
      setIsCameraOn(!isCameraOn);
    }
  };

  const handleEndConsultation = async () => {
    if (callObjectRef.current) {
      await callObjectRef.current.leave();
    }
    onEndCall();
  };

  const otherPersonName = role === "DOCTOR" ? patientName : `Dr. ${doctorName}`;

  return (
    <div className="gh-video-room relative w-full h-full min-h-[500px] bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 flex flex-col justify-between text-white shadow-2xl">
      {/* Header Bar */}
      <div className="absolute top-0 inset-x-0 z-20 bg-gradient-to-b from-slate-950/80 to-transparent p-4 flex items-center justify-between backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-sm font-semibold text-white">
            GoodHealth Virtual Consultation
          </span>
          <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300">
            {role === "DOCTOR" ? "Doctor Host" : "Patient"}
          </span>
        </div>

        <div className="text-xs text-slate-300 bg-slate-900/60 px-3 py-1 rounded-full border border-slate-700">
          Participant: <strong className="text-white">{otherPersonName}</strong>
        </div>
      </div>

      {/* Reconnecting / Error Alerts */}
      {callState === "reconnecting" && (
        <div className="absolute top-16 inset-x-4 z-30 bg-amber-500/90 text-slate-950 p-2 rounded-lg text-xs font-semibold text-center backdrop-blur">
          Reconnecting to consultation... Please check your internet connection.
        </div>
      )}

      {errorMessage && (
        <div className="absolute top-16 inset-x-4 z-30 bg-red-600/90 text-white p-3 rounded-lg text-xs font-semibold text-center backdrop-blur">
          {errorMessage}
        </div>
      )}

      {/* Main Video Grid */}
      <div ref={containerRef} className="relative flex-1 w-full h-full flex items-center justify-center bg-slate-900">
        {callState === "joining" && (
          <div className="flex flex-col items-center gap-3 text-slate-400">
            <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm">Connecting to secure video session...</p>
          </div>
        )}

        {callState === "joined" && !remoteParticipant && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 bg-slate-950/80 p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-3 text-2xl font-bold text-slate-300">
              {otherPersonName.charAt(0)}
            </div>
            <p className="text-base font-semibold text-white mb-1">
              Waiting for {otherPersonName} to join...
            </p>
            <p className="text-xs text-slate-400 max-w-sm">
              Your doctor or patient will enter the consultation automatically once connected.
            </p>
          </div>
        )}
      </div>

      {/* Footer Controls Toolbar */}
      <div className="absolute bottom-0 inset-x-0 z-20 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-transparent p-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={toggleAudio}
          className={`p-3.5 rounded-full font-medium transition text-sm flex items-center gap-2 ${
            isMicOn
              ? "bg-slate-800 hover:bg-slate-700 text-white"
              : "bg-red-600 text-white"
          }`}
        >
          {isMicOn ? "Mute" : "Unmute"}
        </button>

        <button
          type="button"
          onClick={toggleVideo}
          className={`p-3.5 rounded-full font-medium transition text-sm flex items-center gap-2 ${
            isCameraOn
              ? "bg-slate-800 hover:bg-slate-700 text-white"
              : "bg-red-600 text-white"
          }`}
        >
          {isCameraOn ? "Stop Video" : "Start Video"}
        </button>

        <Button
          variant="destructive"
          onClick={handleEndConsultation}
          className="rounded-full px-6 py-3 text-sm font-semibold"
        >
          End Consultation
        </Button>
      </div>
    </div>
  );
}
