"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";

export interface PreCallDeviceCheckProps {
  participantRole: "PATIENT" | "DOCTOR";
  otherParticipantName: string;
  onJoin: (devices: { audioDeviceId: string; videoDeviceId: string }) => void;
  onCancel: () => void;
}

export function PreCallDeviceCheck({
  participantRole,
  otherParticipantName,
  onJoin,
  onCancel,
}: PreCallDeviceCheckProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [audioDevices, setAudioDevices] = useState<MediaDeviceInfo[]>([]);
  const [videoDevices, setVideoDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedAudio, setSelectedAudio] = useState<string>("");
  const [selectedVideo, setSelectedVideo] = useState<string>("");

  const [isMicEnabled, setIsMicEnabled] = useState(true);
  const [isCameraEnabled, setIsCameraEnabled] = useState(true);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [isLoadingMedia, setIsLoadingMedia] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function initMedia() {
      try {
        setIsLoadingMedia(true);
        setPermissionError(null);

        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

        if (!isMounted) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

        // Enumerate devices
        const devices = await navigator.mediaDevices.enumerateDevices();
        const audios = devices.filter((d) => d.kind === "audioinput");
        const videos = devices.filter((d) => d.kind === "videoinput");

        setAudioDevices(audios);
        setVideoDevices(videos);

        if (audios.length > 0) setSelectedAudio(audios[0].deviceId);
        if (videos.length > 0) setSelectedVideo(videos[0].deviceId);

        setIsLoadingMedia(false);
      } catch (error) {
        if (!isMounted) return;
        setIsLoadingMedia(false);
        if (error instanceof DOMException) {
          if (
            error.name === "NotAllowedError" ||
            error.name === "PermissionDeniedError"
          ) {
            setPermissionError(
              "Camera and microphone access was denied. Please allow permissions in your browser settings to join the virtual consultation.",
            );
          } else if (
            error.name === "NotFoundError" ||
            error.name === "DevicesNotFoundError"
          ) {
            setPermissionError(
              "No camera or microphone found. Please connect a working media device.",
            );
          } else {
            setPermissionError(`Media device error: ${error.message}`);
          }
        } else {
          setPermissionError(
            "Could not access camera/microphone. Please check browser permissions.",
          );
        }
      }
    }

    initMedia();

    return () => {
      isMounted = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const toggleMic = () => {
    if (streamRef.current) {
      const audioTrack = streamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !isMicEnabled;
        setIsMicEnabled(!isMicEnabled);
      }
    }
  };

  const toggleCamera = () => {
    if (streamRef.current) {
      const videoTrack = streamRef.current.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !isCameraEnabled;
        setIsCameraEnabled(!isCameraEnabled);
      }
    }
  };

  const handleJoin = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
    }
    onJoin({
      audioDeviceId: selectedAudio,
      videoDeviceId: selectedVideo,
    });
  };

  return (
    <div className="gh-precall-check bg-white dark:bg-slate-900 rounded-xl p-6 max-w-xl w-full shadow-2xl border border-slate-200 dark:border-slate-800">
      <div className="mb-4 text-center">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          Virtual Consultation Setup
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {participantRole === "DOCTOR"
            ? `Preparing call with Patient ${otherParticipantName}`
            : `Preparing call with Dr. ${otherParticipantName}`}
        </p>
      </div>

      {permissionError ? (
        <div className="bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 p-4 rounded-lg text-sm mb-4">
          <p className="font-semibold mb-1">Device Permission Required</p>
          <p>{permissionError}</p>
        </div>
      ) : null}

      <div className="relative aspect-video bg-slate-950 rounded-lg overflow-hidden mb-4 flex items-center justify-center border border-slate-800">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover ${!isCameraEnabled ? "hidden" : ""}`}
        />

        {(!isCameraEnabled || isLoadingMedia) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 bg-slate-900/90">
            {isLoadingMedia ? (
              <p className="text-sm">Testing camera and microphone...</p>
            ) : (
              <p className="text-sm">Camera is turned off</p>
            )}
          </div>
        )}

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-slate-900/80 backdrop-blur px-3 py-1.5 rounded-full border border-slate-700">
          <button
            type="button"
            onClick={toggleMic}
            className={`p-2 rounded-full text-xs font-medium transition ${
              isMicEnabled
                ? "bg-slate-700 hover:bg-slate-600 text-white"
                : "bg-red-600 text-white"
            }`}
          >
            {isMicEnabled ? "Mic On" : "Mic Off"}
          </button>

          <button
            type="button"
            onClick={toggleCamera}
            className={`p-2 rounded-full text-xs font-medium transition ${
              isCameraEnabled
                ? "bg-slate-700 hover:bg-slate-600 text-white"
                : "bg-red-600 text-white"
            }`}
          >
            {isCameraEnabled ? "Camera On" : "Camera Off"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Microphone
          </label>
          <select
            value={selectedAudio}
            onChange={(e) => setSelectedAudio(e.target.value)}
            disabled={audioDevices.length === 0}
            className="w-full text-xs p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            {audioDevices.map((d) => (
              <option key={d.deviceId} value={d.deviceId}>
                {d.label || `Microphone ${d.deviceId.slice(0, 5)}`}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Camera
          </label>
          <select
            value={selectedVideo}
            onChange={(e) => setSelectedVideo(e.target.value)}
            disabled={videoDevices.length === 0}
            className="w-full text-xs p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
          >
            {videoDevices.map((d) => (
              <option key={d.deviceId} value={d.deviceId}>
                {d.label || `Camera ${d.deviceId.slice(0, 5)}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleJoin}
          disabled={isLoadingMedia}
        >
          {participantRole === "DOCTOR" ? "Start Consultation" : "Join Consultation"}
        </Button>
      </div>
    </div>
  );
}
