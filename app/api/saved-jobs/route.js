import { requireUser } from "@/lib/auth";
import { isJobPublic } from "@/lib/jobs";
import { ApiError, handleError, parseBody, parseQuery, successResponse } from "@/lib/response";
import { findSavedJob, listMySavedJobs } from "@/lib/savedJobs";
import { create, findById } from "@/lib/store";
import { saveJobSchema, savedJobListQuerySchema } from "@/validators/savedJob";

// A job seeker sees only their own saved jobs.
export async function GET(request) {
  try {
    const user = await requireUser(request, ["job_seeker"]);
    const query = parseQuery(request, savedJobListQuerySchema);
    return successResponse(listMySavedJobs(user, query));
  } catch (error) {
    return handleError(error);
  }
}

// A job seeker saves a job to look at later.
export async function POST(request) {
  try {
    const user = await requireUser(request, ["job_seeker"]);
    const { jobId } = await parseBody(request, saveJobSchema);

    // There is no waiting from here to the save, so a double click
    // cannot save the same job twice.
    const job = findById("jobs", jobId);
    // Hidden jobs look missing, so a guessed id reveals nothing.
    if (!job || !isJobPublic(job)) {
      throw new ApiError("Job not found", 404);
    }
    if (findSavedJob(jobId, user.id)) {
      throw new ApiError("You have already saved this job", 409);
    }

    const savedJob = create("savedJobs", { userId: user.id, jobId });
    return successResponse(savedJob, 201);
  } catch (error) {
    return handleError(error);
  }
}
