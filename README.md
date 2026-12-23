# Amresh Chaurasiya

**Forward Deployed Engineer @ Stealth Startups** · B.Tech CSE ’27

I build backend systems and tools for debugging AI agents. As a backend intern at Valoron Consulting, I worked on a multi-tenant SaaS product using TypeScript, PostgreSQL and Prisma.

[More projects](#more-projects) · [Portfolio](https://www.amreshdev.me) · [LinkedIn](https://www.linkedin.com/in/amresh-chaurasiya-513421308/) · [X](https://x.com/Amresh__01)

## CineSpot

Pick a seat in a 3D cinema, preview the view from that seat, and hold it for five minutes while you pay.<br>
I built the booking system to keep two customers from buying the same seat during a flash sale.

**[Try CineSpot](https://cinespot.amreshdev.me/)** · [Source code](https://github.com/Amresh-01/Movie-ticket) · [Commit history](https://github.com/Amresh-01/Movie-ticket/commits/main/) · [Booking tests](https://github.com/Amresh-01/Movie-ticket/blob/main/backend/tests/booking.test.ts)

**500 customers, 80 seats.** In a [k6 load test](https://github.com/Amresh-01/Movie-ticket/actions/runs/50363553526/job/155371629908), 80 customers secured seats and completed payment. The other 420 received a conflict response. The test then checked seat ownership and payment records in PostgreSQL.

### What happens when two people pick the same seats?

If one customer selects A1 then A2 and another selects A2 then A1, each transaction could lock one seat and wait for the other. I sort the seat IDs first, so both transactions try A1 first. I use PostgreSQL’s `SELECT … FOR UPDATE` to lock the rows while I check availability and create the hold.

### What broke

When a customer tried to release a seat, the dialog could close even if the API request failed. That made a seat look released while the hold was still active. I [changed the dialog to stay open on failure](https://github.com/Amresh-01/Movie-ticket/pull/4) so the customer can retry.

## More projects

### AI and developer tools

| Project | What it does |
| --- | --- |
| [Graphsight](https://github.com/Amresh-01/Graphsight) · [Demo](https://graphsight.amreshdev.me/) | Compares retrieved passages with an AI agent’s answer locally, without another model call. |
| [AgentOS](https://www.amreshdev.me/work/agentos) | Coordinates AI agents, background workers, tools and memory on a self-hosted server. |
| [LoadForge](https://www.amreshdev.me/work/loadforge) | Runs API load tests and tracks performance as traffic increases. |
| [PulseWatch](https://www.amreshdev.me/work/pulsewatch) | Monitors uptime and helps teams manage incidents. |
| [GraphMind](https://www.amreshdev.me/work/graphmind) | Connects information across documents so users can search and query it. |
| [GitView](https://github.com/Amresh-01/GitView) | Lets users explore GitHub data through the GitHub API. |

### Web apps

| Project | What it does |
| --- | --- |
| [Canteeno](https://github.com/Amresh-01/Canteeno) · [Demo](https://canteeno-peach.vercel.app/) | Handles food orders and cafeteria operations on campus. |
| [HealthcareAI](https://github.com/Amresh-01/HealthcareAi) · [Frontend](https://github.com/Amresh-01/HealhcareAi-frontend) · [Demo](https://healhcare-ai.vercel.app/) | Combines a health information chatbot with symptom analysis. |
| Startup Hunt *(in progress)* | Matches engineers with hiring YC startups and tracks outreach and follow-ups. |
| [Jobify](https://github.com/Amresh-01/Jobify) | Lets employers post jobs and applicants manage their applications. |
| [Real-Time Chat](https://github.com/Amresh-01/Real-Time-Chat) | Lets users exchange messages in real time. |
| [Notes App](https://github.com/Amresh-01/Notes-App) | Creates, edits and stores personal notes online. |
| [Ajay Cafe](https://github.com/Amresh-01/Ajay_cafe) | Helps manage café operations and customer interactions. |
| [Crypto Tracker](https://github.com/Amresh-01/Crypto-Tracker) | Tracks cryptocurrency prices using CoinGecko data. |
| [Product Hunt](https://github.com/Amresh-01/Product-Hunt) | Displays a product feed with simulated upvotes. |
| [Portfolio](https://github.com/Amresh-01/new-portfolio) · [Website](https://www.amreshdev.me) | Collects my project write-ups, experience and open-source work. |

<details>
<summary>Earlier projects, data analysis and practice repos</summary>

- **Frontend** · [Netflix landing page](https://github.com/Amresh-01/Netflix--project) · [Spotify project](https://github.com/Amresh-01/Spotify-project) · [React](https://github.com/Amresh-01/ReactJs) · [Next.js](https://github.com/Amresh-01/Nextjs-Practice)
- **Python and data** · [House price analysis](https://github.com/Amresh-01/EDA) · [Object-oriented Python](https://github.com/Amresh-01/OOPS-Python)
- **Deployment and personal sites** · [AWS deployment notes](https://github.com/Amresh-01/Aws-Deployment-command) · [GitHub Pages](https://github.com/Amresh-01/Amresh-01.github.io) · [Profile README](https://github.com/Amresh-01/Amresh-01)

</details>

## Open source

- **[0security](https://github.com/0sec-labs/0security/pull/367)** — I added per-tool change tracking for plugins.
- **[Twenty](https://github.com/twentyhq/twenty/pull/22215)** — I fixed how the CRM records the source of changes made by AI agents and MCP clients.
- **[RoboCurve](https://github.com/robocurve/inspect-robots/pull/41)** — I fixed how the robotics evaluation framework handles empty and dark video frames.
- **[InsForge](https://github.com/InsForge/InsForge/pull/1495)** — I added support for multiple admins on self-hosted dashboards.

[Browse my open-source forks](https://github.com/Amresh-01?tab=repositories&type=fork)

<details>
<summary>Recent pull requests and project activity</summary>

### Merged contributions

<!--OSS:START-->
- **[0sec-labs/0security](https://github.com/0sec-labs/0security)**: [Feat/web per tool breakdown](https://github.com/0sec-labs/0security/pull/372) · 2026-11-15
- **[0sec-labs/0security](https://github.com/0sec-labs/0security)**: [feat(cli): calculate per-tool hashes and track changed tools on plugi…](https://github.com/0sec-labs/0security/pull/367) · 2026-11-15
- **[0sec-labs/0security](https://github.com/0sec-labs/0security)**: [fix(runtime): validate custom-provider usage and clarify workflow accounting errors](https://github.com/0sec-labs/0security/pull/313) · 2026-11-13
- **[robocurve/inspect-robots](https://github.com/robocurve/inspect-robots)**: [Reject non-string LLMAgentPolicy config options with a guided ConfigError (fixes #169)](https://github.com/robocurve/inspect-robots/pull/170) · 2026-08-30
- **[robocurve/inspect-robots-yam](https://github.com/robocurve/inspect-robots-yam)**: [docs: fix uv run note, stale Quickstart reference, and inline .env in…](https://github.com/robocurve/inspect-robots-yam/pull/57) · 2026-07-17
- **[robocurve/inspect-robots](https://github.com/robocurve/inspect-robots)**: [fix: success evaluation fallback, handle empty/dark float frames, and…](https://github.com/robocurve/inspect-robots/pull/41) · 2026-07-14
- **[InsForge/InsForge](https://github.com/InsForge/InsForge)**: [fix: remove obsolete version attribute from docker-compose.yml](https://github.com/InsForge/InsForge/pull/1623) · 2026-07-02
- **[twentyhq/twenty](https://github.com/twentyhq/twenty)**: [fix: stamp MCP and AI Agent writes with FieldActorSource.AGENT](https://github.com/twentyhq/twenty/pull/22215) · 2026-06-26
<!--OSS:END-->

[All merged contributions](https://github.com/search?q=author%3AAmresh-01+is%3Apr+is%3Amerged+-user%3AAmresh-01&type=pullrequests)

### Open pull requests

<!--REVIEW:START-->
- **[kubeflow/docs-agent](https://github.com/kubeflow/docs-agent)**: [fix(pipelines): add collection lease coordination to prevent concurrent ingestion races (#286)](https://github.com/kubeflow/docs-agent/pull/287) · 2026-11-04
- **[foss42/apidash](https://github.com/foss42/apidash)**: [Fix auto pong](https://github.com/foss42/apidash/pull/1890) · 2026-10-27
<!--REVIEW:END-->

### My projects

<!--SHIPPED:START-->
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [Add email OTP password recovery and session revocation](https://github.com/Amresh-01/Movie-ticket/pull/7) · 2026-12-18
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [Add interface motion and interruptible auditorium feedback](https://github.com/Amresh-01/Movie-ticket/pull/6) · 2026-12-18
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [PR-5: Distinguish API failures from missing and empty states](https://github.com/Amresh-01/Movie-ticket/pull/4) · 2026-12-05
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [Measure the 500-customer flash-sale workload](https://github.com/Amresh-01/Movie-ticket/pull/5) · 2026-12-05
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [Gate Render startup on the Neon migration cutover](https://github.com/Amresh-01/Movie-ticket/pull/3) · 2026-12-05
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [PR-1: Exercise booking invariants against PostgreSQL](https://github.com/Amresh-01/Movie-ticket/pull/2) · 2026-12-04
<!--SHIPPED:END-->

<!--UPDATED:START-->
<sub>Auto-updated by a GitHub Action on 2026-12-19.</sub>
<!--UPDATED:END-->

</details>
