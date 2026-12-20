import { requireUser } from "@/lib/auth";
import { ApiError, handleError, successResponse } from "@/lib/response";
import { findSavedJob } from "@/lib/savedJobs";
import { remove } from "@/lib/store";
import { saveJobSchema } from "@/validators/savedJob";

// A job seeker unsaves a job. This works even if the job has closed,
// so old jobs can always be cleaned out of the list.
export async function DELETE(request, { params }) {
  try {
    const user = await requireUser(request, ["job_seeker"]);

    // Same id rule as saving, so a broken link gets a clear 400 message.
    const result = saveJobSchema.safeParse(await params);
    if (!result.success) {
      throw new ApiError(result.error.issues[0].message, 400);
    }
    const { jobId } = result.data;

    // Looking up by the user's own id means nobody can unsave for someone else.
    const savedJob = findSavedJob(jobId, user.id);
    if (!savedJob) {
      throw new ApiError("This job is not in your saved list", 404);
    }

    remove("savedJobs", savedJob.id);
    return successResponse({ jobId });
  } catch (error) {
    return handleError(error);
  }
}
