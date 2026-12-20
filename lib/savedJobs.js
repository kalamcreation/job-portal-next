// Saved job rules used by both the API routes and the pages.
import "server-only";
import { isJobPublic } from "@/lib/jobs";
import { newestFirst, paginate } from "@/lib/list";
import { findById, findMany } from "@/lib/store";

export function findSavedJob(jobId, userId) {
  return (
    findMany("savedJobs", (item) => item.jobId === jobId && item.userId === userId)[0] ?? null
  );
}

// One lookup for a whole list of job cards, instead of one per card.
export function getSavedJobIds(userId) {
  return new Set(findMany("savedJobs", (item) => item.userId === userId).map((item) => item.jobId));
}

export function listMySavedJobs(user, { page, limit }) {
  // A job can be deleted after it was saved. Skipping it keeps the list from crashing.
  const matches = findMany(
    "savedJobs",
    (item) => item.userId === user.id && findById("jobs", item.jobId)
  );

  const { items, ...pageInfo } = paginate(newestFirst(matches), { page, limit });
  const savedJobs = items.map((item) => {
    const job = findById("jobs", item.jobId);
    const company = findById("companies", job.companyId);
    return {
      ...item,
      job: {
        id: job.id,
        title: job.title,
        companyName: company.name,
        location: job.location,
        deadline: job.deadline,
        // Lets the page avoid linking to a job the seeker can no longer open.
        isAvailable: isJobPublic(job),
      },
    };
  });
  return { savedJobs, ...pageInfo };
}
