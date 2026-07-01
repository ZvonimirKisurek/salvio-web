import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "./analytics";
import { createJob, getJob, getJobResults, jobStreamUrl } from "./api";
import {
  hasCompletedFirstSearch,
  markFirstSearchCompleted,
} from "./session";
import type {
  CreateJobRequest,
  JobProgressEvent,
  JobResults,
  JobStatus,
} from "./types";

export interface JobRunState {
  jobId: string | null;
  status: JobStatus | null;
  stage: string | null;
  pct: number; // 0..1
  message: string;
  results: JobResults | null;
  error: string | null;
  running: boolean;
}

const IDLE: JobRunState = {
  jobId: null,
  status: null,
  stage: null,
  pct: 0,
  message: "",
  results: null,
  error: null,
  running: false,
};

const TERMINAL: JobStatus[] = ["completed", "failed", "awaiting_input"];

/**
 * Create a discovery job and follow it live over the WebSocket
 * (/v1/jobs/{id}/stream), with a polling fallback if the socket drops.
 * Fetches results once the job reaches a terminal/awaiting state.
 */
export function useJobRunner() {
  const [state, setState] = useState<JobRunState>(IDLE);
  const wsRef = useRef<WebSocket | null>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const doneRef = useRef(false);

  const cleanup = useCallback(() => {
    wsRef.current?.close();
    wsRef.current = null;
    if (pollRef.current) clearInterval(pollRef.current);
    pollRef.current = null;
  }, []);

  useEffect(() => cleanup, [cleanup]);

  const finish = useCallback(
    async (jobId: string, status: JobStatus) => {
      if (doneRef.current) return;
      doneRef.current = true;
      cleanup();
      try {
        const results = status === "failed" ? null : await getJobResults(jobId);
        if (status !== "failed" && !hasCompletedFirstSearch()) {
          markFirstSearchCompleted();
          track("first_search_completed", { job_id: jobId });
        }
        setState((s) => ({
          ...s,
          status,
          pct: 1,
          results,
          running: false,
          error: status === "failed" ? s.error || "Job failed" : null,
        }));
      } catch (e) {
        setState((s) => ({
          ...s,
          status,
          running: false,
          error: e instanceof Error ? e.message : String(e),
        }));
      }
    },
    [cleanup],
  );

  const start = useCallback(
    async (req: CreateJobRequest) => {
      cleanup();
      doneRef.current = false;
      setState({ ...IDLE, running: true });
      let jobId: string;
      try {
        const job = await createJob(req);
        jobId = job.id;
        setState((s) => ({
          ...s,
          jobId,
          status: job.status,
          stage: job.stage,
        }));
      } catch (e) {
        setState({
          ...IDLE,
          error: e instanceof Error ? e.message : String(e),
        });
        return;
      }

      // Live progress stream.
      try {
        const ws = new WebSocket(jobStreamUrl(jobId));
        wsRef.current = ws;
        ws.onmessage = (ev) => {
          let data: JobProgressEvent;
          try {
            data = JSON.parse(ev.data);
          } catch {
            return;
          }
          if (data.error) return;
          setState((s) => ({
            ...s,
            status: (data.status as JobStatus) ?? s.status,
            stage: data.stage ?? s.stage,
            pct: typeof data.pct === "number" ? data.pct : s.pct,
            message: data.message ?? s.message,
          }));
          if (data.status && TERMINAL.includes(data.status as JobStatus)) {
            void finish(jobId, data.status as JobStatus);
          }
        };
      } catch {
        /* fall through to polling */
      }

      // Poll fallback: also covers a WS that closes before the terminal event.
      pollRef.current = setInterval(async () => {
        try {
          const job = await getJob(jobId);
          setState((s) => ({ ...s, status: job.status, stage: job.stage }));
          if (TERMINAL.includes(job.status)) {
            void finish(jobId, job.status);
          }
        } catch {
          /* transient; keep polling */
        }
      }, 4000);
    },
    [cleanup, finish],
  );

  const reset = useCallback(() => {
    cleanup();
    doneRef.current = false;
    setState(IDLE);
  }, [cleanup]);

  return { state, start, reset };
}
