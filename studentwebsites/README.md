# Student websites directory

This directory is kept separate from the LMS application source and its tracked Git files. It is the future runtime storage root for student project files on a deployment host.

## Project types

- `portfolios/` — usually external links; no copied files needed.
- `frontend-only/` — browser-only projects and their build output.
- `static/` — static website build output or externally hosted links.
- `full-stack/` — project code/builds and per-project runtime data, isolated from the LMS process and database.

The public showcase reads project metadata and links from the MySQL `student_projects` table. The project folders are placeholders for the later upload/publish workflow. Do not put student project files in the LMS Git repository; each full-stack source project can keep its own Git repository. A later admin page can add, edit, publish, and remove catalog rows without rebuilding the public page.

On Ubuntu, the deployment folder can be placed on the data drive at `/mnt/storage/studentwebsites/`. Keep the LMS service and project runtimes separate, and publish full-stack demos only through an isolated reverse-proxy route with per-project limits.
