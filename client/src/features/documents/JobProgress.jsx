import { useEffect, useState } from "react";
import { useDocumentsStore } from "./documentsStore.js";

export default function JobProgress({ jobId, progress }) {
  const [pollError, setPollError] = useState(null);
  const refreshJob = useDocumentsStore((state) => state.refreshJob);

  useEffect(() => {
    let stopped = false;
    let timerId;

    async function pollJob() {
      let job;
      try {
        job = await refreshJob(jobId);
      } catch (error) {
        if (error.status === 401 || error.status === 404) {
          setPollError(error.message);
          return;
        }
      }

      if (stopped) return;

      if (job?.status === "done" || job?.status === "failed") return;

      timerId = setTimeout(pollJob, 2000);
    }

    pollJob();
    return () => {
      stopped = true;
      clearTimeout(timerId);
    };
  }, [jobId, refreshJob]);

  return (
    <div className="mt-1.5 w-full">
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-elevated"
        role="progressbar"
        aria-label="Avanzamento dell'elaborazione"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div
          className="h-full rounded-full bg-secondary transition-[width] duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      {pollError && <p className="mt-1 text-xs text-danger">{pollError}</p>}
    </div>
  );
}
