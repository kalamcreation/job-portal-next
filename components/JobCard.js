import Link from "next/link";
import SaveJobButton from "@/components/SaveJobButton";
import { formatDate, formatLabel, formatSalary } from "@/lib/format";

// showSave is only true for job seekers, so others never see the button.
export default function JobCard({ job, showSave = false, isSaved = false }) {
  return (
    <article className="card min-w-0 wrap-break-word">
      <h2 className="text-lg font-semibold">
        <Link href={`/jobs/${job.id}`} className="hover:text-teal-700 hover:underline">
          {job.title}
        </Link>
      </h2>
      <p className="text-sm text-stone-600">
        {job.company.name}, {job.location}
      </p>
      <p className="mt-3 text-sm">
        {formatLabel(job.jobType)} · {formatLabel(job.experienceLevel)} ·{" "}
        {formatSalary(job.salaryMin, job.salaryMax)}
      </p>
      <p className="mt-1 text-sm text-stone-600">{job.skills.join(", ")}</p>
      <p className="mt-3 text-sm text-stone-500">Apply by {formatDate(job.deadline)}</p>
      {showSave && (
        <div className="mt-4">
          <SaveJobButton jobId={job.id} isSaved={isSaved} />
        </div>
      )}
    </article>
  );
}
