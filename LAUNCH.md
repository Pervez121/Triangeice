# TriangeIce Institute · 20 days - December 14 to January 2

Aim for working local forms by day 12, a local release candidate by day 18 and two days for fixes. Count from your first session. If a check fails, spend the next session solving it and trim optional polish. Keep donations, a CMS, volunteer accounts, badges and dashboard expansion outside this release.

Spend 10 minutes predicting how one feature works, 35 minutes making or testing one change, 10 minutes checking the result, and 5 minutes recording what you learned. Commit only reviewed files. Keep credentials and real submissions out of Git and screenshots.

| Day | Practice | Finish when |
| --- | --- | --- |
| 1 | Trace a request through App Router. Run npm run dev after setup. | You can map /volunteer to its page, form and server handler. |
| 2 | Learn Git branches and trace the form handler. | You can explain why validation belongs on the server and locate the branch diff. |
| 3 | Compare the homepage and About with approved organization details. | Each public claim has a source or is removed. |
| 4 | Edit one project in your own words. Check Research and Communities too. | Visitors can distinguish planned work from completed work. |
| 5 | Study responsive Tailwind classes. Test at 360, 768 and 1280 pixels. | Every page is reachable and no horizontal scroll appears. |
| 6 | Practice keyboard navigation and check headings, contrast and image descriptions. | You can reach and use both forms without a mouse. |
| 7 | Set up an empty development PostgreSQL database. Study the migration before applying it. | You can find the submissions table and explain its columns. |
| 8 | Submit a fictional contact message and inspect it in Prisma Studio. | Exactly one matching row appears. |
| 9 | Trace a volunteer application. Edit one prompt and retest. | You can distinguish applications from messages in storage. |
| 10 | Test validation and failure handling. Try whitespace, malformed email and a disconnected test database. | No invalid row or false success appears. |
| 11 | Agree who reads submissions, how long to keep them and how to handle deletion. | The notice matches actual practice and a staff member can retrieve and delete a test record. |
| 12 | Run the app locally with fictional data and inspect logs. | A fresh local start accepts both forms and shows saved data after restarting. |
| 13 | Review page titles, descriptions, sitemap and robots rules. | Public URLs use the intended host and private pages stay out of the sitemap. |
| 14 | Inspect images and loading on a phone. Replace unapproved media. | Images load over mobile data and have accurate alternative text. |
| 15 | Ask a tester to find a project and apply without help. | Record friction and fix the largest issue. |
| 16 | Review access, spam controls, backups and recovery. | Admin setup is inaccessible and a test backup can be restored separately. |
| 17 | Rehearse a clean install, migration, lint, build and production start. | Record the working commit and how to redeploy it. |
| 18 | Rehearse a full local demo with npm start. | Every public page loads and both submissions reach the development database. |
| 19 | Check logs and broken links. Delete synthetic records. | No unresolved errors affect the public flows. |
| 20 | Use this buffer for fixes and teach back the architecture. | You can explain a request from click to database, build a change and explain how to undo it. |

## Extra weekend hour

The first hour follows the table. On weekdays any spare time is optional. On weekends spend your second hour on these exercises.

- Dec 19, day 6 - Try the entire site using only Tab, Enter and Shift+Tab. Fix one navigation issue.
- Dec 20, day 7 - Sketch the connection between form fields and columns. Insert and remove a fake row in the development database.
- Dec 26, day 13 - Check link previews and titles. Keep test deployments out of search results.
- Dec 27, day 14 - Compare the mobile homepage before and after one image improvement.
- Jan 2, day 20 - Demonstrate the app, explain a failed request and prioritize the next three issues.

## Local setup and optional hosting after day 20

1. Start with an empty local PostgreSQL database or a [Neon Free](https://neon.com/pricing) development project. Copy its connection string into a local .env as DATABASE_URL. Never commit credentials. Use a separate empty database for the hosted preview. Do not run the initial migration on an existing populated database without baselining.
2. Run npm ci, npx prisma generate, npx prisma migrate deploy and npm run dev in order. Open http://localhost:3000. Run npx prisma studio locally to review Submission records. There is no email notification. Use fictional data for the demo.
### After local acceptance only

3. Run npm run lint and npm run build. Review the diff and push the approved branch to GitHub. In Render choose New - Blueprint, connect Pervez121/Triangeice, select that branch and supply the preview DATABASE_URL privately. Check the plan says Free before applying. The build applies migrations to this database. Subsequent pushes can trigger redeployment.
4. Use the generated onrender.com address. Check both forms and confirm their rows in the preview database. Test invalid input and confirm /api/seed is gone. No Hostinger or DNS changes are needed.
5. [Render Free](https://render.com/docs/free) sleeps after 15 minutes idle and is intended for previews. Before real intake, review privacy, staff access, rate limits, backup and recovery, content approval and hosting reliability. Rotate any administrator credentials previously initialized with the old seed route.

## Daily coaching prompt

Day __ of LAUNCH.md. Ask me to predict the result, show me the relevant files, let me try one change, then review my diff and quiz me.
