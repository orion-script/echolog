"use client";

import { useState, useRef, useEffect } from "react";
import { Mic, Square, Loader2, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function AudioRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [responseText, setResponseText] = useState("");

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = handleStop;
      mediaRecorder.start();
      setIsRecording(true);
      setTranscript("");
      setResponseText("");
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Microphone access denied. Please enable it to use EchoLog.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsProcessing(true);

      // Stop all tracks to release mic
      mediaRecorderRef.current.stream
        .getTracks()
        .forEach((track) => track.stop());
    }
  };

  const handleStop = async () => {
    const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });

    // Create FormData to send to API
    const formData = new FormData();
    formData.append("audio", audioBlob);

    try {
      const res = await fetch("/api/conversation", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.transcript) setTranscript(data.transcript);
      if (data.response) setResponseText(data.response);

      if (data.audioUrl) {
        playResponse(data.audioUrl);
      }
    } catch (error) {
      console.error("API Error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const playResponse = (url: string) => {
    if (audioPlayerRef.current) {
      audioPlayerRef.current.src = url;
      audioPlayerRef.current.play();
      setIsPlaying(true);
      audioPlayerRef.current.onended = () => setIsPlaying(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 w-full max-w-md mx-auto">
      {/* Visualizer / Status Ring */}
      <div
        className={cn(
          "relative flex items-center justify-center w-64 h-64 rounded-full border-4 transition-all duration-500",
          isRecording
            ? "border-red-500 shadow-[0_0_40px_rgba(239,68,68,0.5)] scale-110"
            : isProcessing
              ? "border-yellow-400 animate-pulse"
              : isPlaying
                ? "border-green-400 shadow-[0_0_40px_rgba(74,222,128,0.5)] scale-105"
                : "border-slate-700",
        )}
      >
        {/* Central Button */}
        <Button
          size="icon"
          onClick={isRecording ? stopRecording : startRecording}
          disabled={isProcessing || isPlaying}
          className={cn(
            "w-32 h-32 rounded-full transition-all duration-300 z-10",
            isRecording
              ? "bg-red-600 hover:bg-red-700"
              : "bg-primary hover:bg-primary/90",
          )}
        >
          {isProcessing ? (
            <Loader2 className="w-12 h-12 text-white animate-spin" />
          ) : isRecording ? (
            <Square className="w-10 h-10 text-white fill-current" />
          ) : (
            <Mic className="w-12 h-12 text-primary-foreground" />
          )}
        </Button>

        {/* Ripples (CSS Animation) */}
        {isRecording && (
          <>
            <div
              className="absolute w-full h-full rounded-full border border-red-500/30 animate-ping"
              style={{ animationDuration: "2s" }}
            ></div>
            <div
              className="absolute w-3/4 h-3/4 rounded-full border border-red-500/50 animate-ping"
              style={{ animationDuration: "2s", animationDelay: "0.5s" }}
            ></div>
          </>
        )}
      </div>

      {/* Text Output */}
      <div className="space-y-4 text-center w-full min-h-[150px]">
        {transcript && (
          <div className="p-4 rounded-lg bg-secondary/50 backdrop-blur-sm border border-border animate-in fade-in slide-in-from-bottom-2">
            <p className="text-xs font-mono text-muted-foreground mb-1 uppercase tracking-wider">
              You said
            </p>
            <p className="text-lg text-foreground font-medium">
              "{transcript}"
            </p>
          </div>
        )}

        {responseText && (
          <div className="p-4 rounded-lg bg-primary/10 border border-primary/20 animate-in fade-in slide-in-from-bottom-4 delay-150">
            <p className="text-xs font-mono text-primary mb-1 uppercase tracking-wider flex items-center justify-center gap-2">
              <Volume2 className="w-3 h-3" /> Nova 2 Sonic
            </p>
            <p className="text-lg text-foreground italic">{responseText}</p>
          </div>
        )}
      </div>

      <audio ref={audioPlayerRef} className="hidden" />
    </div>
  );
}
