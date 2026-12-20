"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import ErrorMessage from "@/components/ErrorMessage";
import { apiRequest } from "@/lib/client";

// Close/reopen and delete buttons for one job in the employer dashboard.
export default function JobActions({ job }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  // Stays true until the refreshed page arrives, so a second click cannot
  // act on the old status (for example "Close" on a job that is now closed).
  const [isRefreshing, startTransition] = useTransition();
  const isBusy = isLoading || isRefreshing;
  const isOpen = job.status === "open";

  async function runAction(method, body) {
    setError("");
    setIsLoading(true);
    try {
      await apiRequest(`/api/jobs/${job.id}`, method, body);
    } catch (actionError) {
      setError(actionError.message);
    } finally {
      setIsLoading(false);
      // Refresh on errors too, for example when someone applied in the
      // meantime and the Delete button must disappear.
      startTransition(() => router.refresh());
    }
  }

  function handleDelete() {
    // Deleting cannot be undone, so ask first.
    if (window.confirm(`Delete "${job.title}"? This cannot be undone.`)) {
      runAction("DELETE");
    }
  }

  return (
    <>
      <button
        type="button"
        disabled={isBusy}
        onClick={() => runAction("PATCH", { status: isOpen ? "closed" : "open" })}
        className="btn btn-secondary"
      >
        {isOpen ? "Close" : "Reopen"}
      </button>
      {/* Jobs with applications can only be closed, so the history is kept. */}
      {job.applicationCount === 0 && (
        <button
          type="button"
          disabled={isBusy}
          onClick={handleDelete}
          className="btn btn-danger"
        >
          Delete
        </button>
      )}
      <ErrorMessage message={error} />
    </>
  );
}
