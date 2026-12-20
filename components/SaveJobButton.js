"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import ErrorMessage from "@/components/ErrorMessage";
import { apiRequest } from "@/lib/client";

// Save/unsave toggle for one job. The server page tells us the current state,
// and a refresh after each click keeps every list on the page correct.
export default function SaveJobButton({ jobId, isSaved }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  // Stays true until the refreshed page arrives, so the button cannot be
  // clicked again while it still shows the old label.
  const [isRefreshing, startTransition] = useTransition();
  const isBusy = isLoading || isRefreshing;

  async function handleClick() {
    setError("");
    setIsLoading(true);
    try {
      if (isSaved) {
        await apiRequest(`/api/saved-jobs/${jobId}`, "DELETE");
      } else {
        await apiRequest("/api/saved-jobs", "POST", { jobId });
      }
    } catch (actionError) {
      // The job may have been saved or unsaved in another tab.
      setError(actionError.message);
    } finally {
      setIsLoading(false);
      // Refresh on errors too, so the button shows the real state again.
      startTransition(() => router.refresh());
    }
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        disabled={isBusy}
        onClick={handleClick}
        className={isSaved ? "btn btn-secondary" : "btn btn-primary"}
      >
        {isBusy ? (isSaved ? "Removing…" : "Saving…") : isSaved ? "Unsave" : "Save job"}
      </button>
      <ErrorMessage message={error} />
    </div>
  );
}
