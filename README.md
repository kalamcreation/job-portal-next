# Job Listing & Application Portal

## Prompt 1
```text
We are building a Job Listing & Application Portal. Read CLAUDE.md first.
* No database: use in-memory store in lib/store.js (Create one if this file doesn't exist & code according to our requirement)
* Use the plan-feature skill in /.claude/skills/plan-feature/SKILL.md to give a high level plan: modules, build order, MVP scope

Do not write any code yet.
```

## Prompt 2
```text
Set up a Next.js App Router Project (JavaScript) with Tailwind CSS , following the,

folder structure in CLAUDE.md. Create lib/store.js with seed data as described in CLAUDE.md, plus lib/auth.js and a response helper. No feature yet, tell me the command to run it.

If any setup instructed here is complete, skip it. Otherwise, go ahead
```

Demo Login
```text
Role	    Email	            Password
Admin	    admin@demo.com	    admin123
Employer	employer@demo.com	employer123
Job seeker	seeker@demo.com	    seeker123
```

## Prompt 3
```text
Use plan-feature, then api-endpoint skill to build auth in app/api/auth/: -> register, login, logout, me. JWT with jose in httpOnly cookie, bcryptjs, Zod validation.
Add role check (job_seeker, employer, admin). Never return the password.
```

## Prompt 4 (Jobs)
```text
Using the api-endpoint skill, build in app/api/:
* Employer: create / update company, full CRUD for jobs (only their own jobs)
* Public Job List: keyword search, filters (jobType, location, experienceLevel), pagination, newest first. Plus get a single job by id
```

## Prompt 5 (Applications)
```text
Using the api-endpoint skill: job seeker can apply (block duplicates, closed or expired jobs)
Employer sees applicants for their own jobs & updates status (pending, reviewed, shortlisted, rejected, hired). Job seeker sees their own applications.
```

## Prompt 6 (Frontend)
```text
Use the frontend-feature skill to build the pages: login/register (show demo credentials).
role-based navbar, job list with search / filters / pagination, job details with Apply, employer dashboard (my jobs, job form, applicants with status dropdown), and "My Applications" for job seekers. Handle loading, error and empty status
```

## Prompt 7 (Review) -> "in a new conversation" (It hasn't been run yet)
```text
Use the code-review skill to review all code. List issues as High / Medium / Low and fix High.
Confirm "npm run dev" runs without errors, and give me a short manual test checklist using the demo accounts.
```

## Prompt 8 (Planing of Saved Job Feature)
```text
Job seekers should be able to save and unsave jobs both from the job details page and directly from the job cards on /jobs. Add a savedJobs collection (id, createdAt, userId, jobId) to the store with no seed data, initialize it in createSeededStore, and make sure an already-running dev server picks it up cleanly after the globalThis line with a quick comment.
On the server side, we'll need helpers to find a single saved job, get a Set of saved job IDs for marking cards, and list a user's saved jobs newest first with pagination—attaching basic job info and skipping any records whose job no longer exists. For the API, wire up GET, POST & DELETE.
```

## Prompt 9 (Build prompt for Saved Job Feature)
```text
Job seekers should be able to save and unsave public jobs from both the /jobs cards and the job details page, and view them at /saved-jobs. Add a collection to the store with no seed data, initialize it in createSeededStore, and add store.savedJobs ??= [] after the globalThis line so a running dev server picks it up. Add Zod validation for jobId and the list pagination query.
```

## Prompt 10 (AI got wrong and how I fixed it)
```text
I found four small bugs in the save button: a fast double click can produce a false error, a stale label can persist after a 409 or 404, the label says "Saving…" while unsaving, and the DELETE route skips Zod validation. I'm fixing all four and dropping aria-pressed, since it conflicts with the changing label.
```

### Demo Accounts

| Role       | Email             | Password    |
|------------|-------------------|-------------|
| Admin      | admin@demo.com    | admin123    |
| Employer   | employer@demo.com | employer123 |
| Job seeker | seeker@demo.com   | seeker123   |

## Assignment

* Test Everything manually in Postman
* Build the "Saved Jobs" feature using your prompt.
    - Job Seekers can save or unsave a job and see a "My Saved Jobs" page
    - Submit: (1) your plan prompt, (2) your final build prompt, (3) 3 lines on what the AI got wrong and how you fixed it. Grading is on *prompt quality*, not code.

## Clone the Github Repo
```bash
git clone https://github.com/risalshahed/mern-17-ostad.git
```

## Change to the Directory
```bash
cd mern-17-ostad
```
## Switch to the Branch
```bash
git switch module-20-job-portal
```

## Install & Run the Project
```bash
npm i
npm run dev
```