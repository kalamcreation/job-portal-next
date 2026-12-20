import { z } from "zod";
import { paginationFields } from "./common";

// Only the job id comes from the user. The owner is taken from the login
// cookie on the server, so nobody can save jobs for someone else.
export const saveJobSchema = z.object({
  jobId: z.uuid({ error: "Job id is not valid" }),
});

export const savedJobListQuerySchema = z.object({
  ...paginationFields,
});
