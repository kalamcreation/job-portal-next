import Link from "next/link";
import { Suspense } from "react";
import EmptyState from "@/components/EmptyState";
import Loading from "@/components/Loading";
import Pagination from "@/components/Pagination";
import SaveJobButton from "@/components/SaveJobButton";
import { requirePageUser } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { readPagination } from "@/lib/response";
import { listMySavedJobs } from "@/lib/savedJobs";

export const metadata = { title: "My Saved Jobs" };

export default function SavedJobsPage({ searchParams }) {
  return (
    <>
      <h1 className="page-title mb-5">My Saved Jobs</h1>
      <Suspense fallback={<Loading label="Loading saved jobs…" />}>
        <SavedJobList searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function SavedJobList({ searchParams }) {
  const user = await requirePageUser(["job_seeker"]);
  const { savedJobs, total, page, totalPages } = listMySavedJobs(
    user,
    readPagination(await searchParams)
  );

  if (total === 0) {
    return (
      <EmptyState
        title="You have not saved any jobs yet"
        text="Save jobs you like, and they will show up here."
        href="/jobs"
        linkLabel="Browse jobs"
      />
    );
  }

  return (
    <>
      <ul className="space-y-4">
        {savedJobs.map(({ id, job, createdAt }) => (
          <li key={id} className="card wrap-break-word">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-semibold">
                  {job.isAvailable ? (
                    <Link href={`/jobs/${job.id}`} className="hover:text-teal-700 hover:underline">
                      {job.title}
                    </Link>
                  ) : (
                    job.title
                  )}
                </h2>
                <p className="text-sm text-stone-600">
                  {job.companyName}, {job.location}
                </p>
                <p className="mt-1 text-sm text-stone-500">
                  Saved {formatDate(createdAt)} · Apply by {formatDate(job.deadline)}
                </p>
                {!job.isAvailable && (
                  <p className="text-sm text-stone-500">This job is no longer available.</p>
                )}
              </div>
              <SaveJobButton jobId={job.id} isSaved />
            </div>
          </li>
        ))}
      </ul>
      <Pagination path="/saved-jobs" page={page} totalPages={totalPages} />
    </>
  );
}
