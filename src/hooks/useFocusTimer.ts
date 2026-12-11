import { useCallback, useEffect, useRef, useState } from "react";

export type TimerStatus = "idle" | "running" | "paused";

export type FinishedSession = {
  startedAt: Date;
  endedAt: Date;
  durationSeconds: number;
};

export function useFocusTimer() {
  const [status, setStatus] = useState<TimerStatus>("idle");
  const [now, setNow] = useState(() => Date.now());

  // Time already studied in earlier running segments, excluding pauses.
  const accumulatedMs = useRef(0);
  // When the current running segment began, or null while paused or idle.
  const segmentStart = useRef<number | null>(null);
  // When the whole session first started, which is what gets saved.
  const sessionStart = useRef<number | null>(null);

  // Re-render once a second while running so the display stays current.
  useEffect(() => {
    if (status !== "running") return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [status]);

  const start = useCallback(() => {
    const t = Date.now();
    if (sessionStart.current === null) sessionStart.current = t;
    segmentStart.current = t;
    setNow(t);
    setStatus("running");
  }, []);

  const pause = useCallback(() => {
    const t = Date.now();
    if (segmentStart.current !== null) {
      accumulatedMs.current += t - segmentStart.current;
    }
    segmentStart.current = null;
    setNow(t);
    setStatus("paused");
  }, []);

  // Ends the session and returns it for saving, or null if it was too short to keep.
  const finish = useCallback((): FinishedSession | null => {
    const t = Date.now();
    if (segmentStart.current !== null) {
      accumulatedMs.current += t - segmentStart.current;
    }

    const durationMs = accumulatedMs.current;
    const startedAt = sessionStart.current;

    accumulatedMs.current = 0;
    segmentStart.current = null;
    sessionStart.current = null;
    setNow(t);
    setStatus("idle");

    if (startedAt === null || durationMs < 1000) return null;

    return {
      startedAt: new Date(startedAt),
      endedAt: new Date(t),
      durationSeconds: Math.round(durationMs / 1000),
    };
  }, []);

  // Discards the session without saving anything.
  const reset = useCallback(() => {
    accumulatedMs.current = 0;
    segmentStart.current = null;
    sessionStart.current = null;
    setNow(Date.now());
    setStatus("idle");
  }, []);

  const elapsedMs =
    accumulatedMs.current +
    (status === "running" && segmentStart.current !== null
      ? now - segmentStart.current
      : 0);

  return {
    status,
    elapsedSeconds: Math.floor(elapsedMs / 1000),
    start,
    pause,
    finish,
    reset,
  };
}
