# Amresh Chaurasiya

**Forward Deployed Engineer @ Stealth Startups**

Backend engineer who also builds AI agent tooling. I make systems that stay correct under load (PostgreSQL concurrency, job queues) and the infra around LLM agents: tracing, evals, and security.

Backend Intern @ Valoron Consulting (multi-tenant SaaS, TypeScript + PostgreSQL + Prisma) · B.Tech CSE '27

[amreshdev.me](https://www.amreshdev.me) · [LinkedIn](https://www.linkedin.com/in/amresh-chaurasiya-513421308/) · [X](https://x.com/Amresh__01)

---

## Currently building

- **[CineSpot](https://github.com/Amresh-01/Movie-ticket):** hardening a booking system for real traffic. Load tests run in CI, and every change goes through a PR.
- **[Graphsight](https://github.com/Amresh-01/Graphsight):** RAG observability that shows which retrieved context an agent actually used.
- **Startup Hunt** *(in progress)*: a tool that matches engineers to hiring YC startups and helps them reach out with real work instead of a résumé.

---

## What I've built

### [CineSpot](https://github.com/Amresh-01/Movie-ticket): seat booking that can't double-book
Ticket booking with 5-minute seat holds, payments, cancellations, and a 3D auditorium view.
- **Correctness:** seat holds use PostgreSQL row locks (`SELECT … FOR UPDATE`). Seat IDs are sorted before locking, so two holds can't deadlock each other.
- **Proof, not claims:** a k6 flash-sale test ([#5](https://github.com/Amresh-01/Movie-ticket/pull/5)) runs 500 logged-in customers against 80 seats. Exactly 80 holds and payments succeed, 420 get a clean conflict, and nothing is dropped. Concurrency is also covered by an automated test suite.
- TypeScript · Node/Express · PostgreSQL · Prisma · Zod · React · Three.js

### [Graphsight](https://github.com/Amresh-01/Graphsight): see what your RAG agent actually used
Agents pull 10–15 chunks into context but answer from 2–3. Graphsight shows which chunks were **retrieved vs. used**, so you can cut wasted tokens and debug ignored context.
- Scores each retrieved chunk against the final answer locally, with zero extra LLM calls.
- Drop-in tracers for LangGraph, LlamaIndex, and CrewAI. Local viewer with no telemetry.
- `pip install graphsight-pro` · [Live demo](http://graphsight.amreshdev.me/)
- Python · FastAPI · TypeScript · React

---

## AI agents & evals

- **Agent observability:** [Graphsight](https://github.com/Amresh-01/Graphsight) traces LangGraph, LlamaIndex and CrewAI agents and scores which retrieved context the model actually used. Published on PyPI as `graphsight-pro`.
- **Evals for robot and VLA models:** merged fixes in RoboCurve's eval framework for physical-AI models ([#41](https://github.com/robocurve/inspect-robots/pull/41), [#170](https://github.com/robocurve/inspect-robots/pull/170)).
- **AI security agents:** per-tool hashing, change tracking and provider usage validation in 0security ([#367](https://github.com/0sec-labs/0security/pull/367), [#313](https://github.com/0sec-labs/0security/pull/313)).
- **Agents writing to real systems:** made Twenty CRM record when a write came from an MCP or AI agent ([#22215](https://github.com/twentyhq/twenty/pull/22215)).
- **ML & deep learning:** PyTorch, scikit-learn and pandas for training and evaluating models.

---

## Open source highlights

| Project | What I shipped |
|---|---|
| <img src="https://github.com/twentyhq.png?size=40" width="18" height="18" alt="" /> **[Twenty](https://github.com/twentyhq/twenty)** (open-source CRM) | Records written by MCP and AI agents are now stamped with the agent as their source ([#22215](https://github.com/twentyhq/twenty/pull/22215)) |
| <img src="https://github.com/InsForge.png?size=40" width="18" height="18" alt="" /> **[InsForge](https://github.com/InsForge/InsForge)** (backend for AI coding agents) | Multi-admin support for self-hosted dashboards: database-backed admins, bcrypt, soft-delete, timing-safe credential checks ([#1495](https://github.com/InsForge/InsForge/pull/1495)) · Postgres permission fix for backups ([#1563](https://github.com/InsForge/InsForge/pull/1563)) · [#1623](https://github.com/InsForge/InsForge/pull/1623) |
| <img src="https://github.com/0sec-labs.png?size=40" width="18" height="18" alt="" /> **[0security](https://github.com/0sec-labs/0security)** (AI security harness) | Per-tool hashing and change tracking for plugins ([#367](https://github.com/0sec-labs/0security/pull/367)), per-tool breakdown in the web UI ([#372](https://github.com/0sec-labs/0security/pull/372)), custom-provider usage validation ([#313](https://github.com/0sec-labs/0security/pull/313)) |
| <img src="https://github.com/robocurve.png?size=40" width="18" height="18" alt="" /> **[RoboCurve inspect-robots](https://github.com/robocurve/inspect-robots)** (eval framework for robot/VLA models) | Success-evaluation fallback and handling of empty/dark frames ([#41](https://github.com/robocurve/inspect-robots/pull/41)), guided config errors ([#170](https://github.com/robocurve/inspect-robots/pull/170)) |

---

## Live activity

**Latest merged PRs in other projects**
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

**In review right now**
<!--REVIEW:START-->
- **[kubeflow/docs-agent](https://github.com/kubeflow/docs-agent)**: [fix(pipelines): add collection lease coordination to prevent concurrent ingestion races (#286)](https://github.com/kubeflow/docs-agent/pull/287) · 2026-11-04
- **[foss42/apidash](https://github.com/foss42/apidash)**: [Fix auto pong](https://github.com/foss42/apidash/pull/1890) · 2026-10-27
<!--REVIEW:END-->

**Recently shipped in my own projects**
<!--SHIPPED:START-->
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [Add email OTP password recovery and session revocation](https://github.com/Amresh-01/Movie-ticket/pull/7) · 2026-12-18
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [Add interface motion and interruptible auditorium feedback](https://github.com/Amresh-01/Movie-ticket/pull/6) · 2026-12-18
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [PR-5: Distinguish API failures from missing and empty states](https://github.com/Amresh-01/Movie-ticket/pull/4) · 2026-12-05
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [Measure the 500-customer flash-sale workload](https://github.com/Amresh-01/Movie-ticket/pull/5) · 2026-12-05
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [Gate Render startup on the Neon migration cutover](https://github.com/Amresh-01/Movie-ticket/pull/3) · 2026-12-05
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [PR-1: Exercise booking invariants against PostgreSQL](https://github.com/Amresh-01/Movie-ticket/pull/2) · 2026-12-04
<!--SHIPPED:END-->

[All my merged PRs →](https://github.com/search?q=author%3AAmresh-01+is%3Apr+is%3Amerged+-user%3AAmresh-01&type=pullrequests)

<!--UPDATED:START-->
<sub>Auto-updated by a GitHub Action on 2026-12-19.</sub>
<!--UPDATED:END-->

---
## Technologies I work with
<table><tr><td valign="top" width="20%">

### Frontend
  <div align="center">
    <a href="https://www.w3schools.com/css/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/css3-original-wordmark.svg" alt="CSS3" height="50" /></a>
    <a href="https://en.wikipedia.org/wiki/HTML5" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/html5-original-wordmark.svg" alt="HTML5" height="50" /></a>
    <a href="https://www.javascript.com/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/javascript-original.svg" alt="JavaScript" height="50" /></a>
    <a href="https://www.typescriptlang.org/" target="_blank"><img style="margin: 10px" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" height="50" /></a>
    <a href="https://reactjs.org/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/react-original-wordmark.svg" alt="React" height="50" /></a>
    <a href="https://nextjs.org/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/nextjs.png" alt="Next.js" height="50" /></a>
    <a href="https://tailwindcss.com/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/tailwindcss.svg" alt="Tailwind CSS" height="50" /></a>
    <a href="https://mui.com/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/mui.png" alt="Material UI" height="50" /></a>
    <a href="https://webpack.js.org/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/webpack-original.svg" alt="Webpack" height="50" /></a>
  </div>

</td>

<td valign="top" width="20%">

### Backend
  <div align="center">
    <a href="https://nodejs.org/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/nodejs-original-wordmark.svg" alt="Node.js" height="50" /></a>
    <a href="https://expressjs.com/" target="_blank"><img style="margin: 10px" src="https://cdn.simpleicons.org/express/888888" alt="Express.js" height="50" /></a>
    <a href="https://www.python.org/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/python-original.svg" alt="Python" height="50" /></a>
    <a href="https://go.dev/" target="_blank"><img style="margin: 10px" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg" alt="Go" height="50" /></a>
    <a href="https://www.rust-lang.org/" target="_blank"><img style="margin: 10px" src="https://cdn.simpleicons.org/rust/888888" alt="Rust" height="50" /></a>
    <a href="https://www.ruby-lang.org/" target="_blank"><img style="margin: 10px" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg" alt="Ruby" height="50" /></a>
    <a href="https://www.java.com/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/java-original-wordmark.svg" alt="Java" height="50" /></a>
    <a href="https://www.php.net/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/php-original.svg" alt="PHP" height="50" /></a>
    <a href="https://www.cprogramming.com/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/c-original.svg" alt="C" height="50" /></a>
    <a href="https://trpc.io/" target="_blank"><img style="margin: 10px" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/trpc/trpc-original.svg" alt="tRPC" height="50" /></a>
    <a href="https://zod.dev/" target="_blank"><img style="margin: 10px" src="https://cdn.simpleicons.org/zod" alt="Zod" height="50" /></a>
    <a href="https://graphql.org/" target="_blank"><img style="margin: 10px" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg" alt="GraphQL" height="50" /></a>
    <a href="https://pytorch.org/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/pytorch-icon.svg" alt="PyTorch" height="50" /></a>
    <a href="https://www.tensorflow.org/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/tensorflow-icon.svg" alt="TensorFlow" height="50" /></a>
  </div>

</td>

<td valign="top" width="20%">

### Databases & ORMs
  <div align="center">
    <a href="https://www.postgresql.org/" target="_blank"><img style="margin: 10px" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" height="50" /></a>
    <a href="https://www.mongodb.com/" target="_blank"><img style="margin: 10px" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB" height="50" /></a>
    <a href="https://www.mysql.com/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/mysql-original-wordmark.svg" alt="MySQL" height="50" /></a>
    <a href="https://www.prisma.io/" target="_blank"><img style="margin: 10px" src="https://cdn.simpleicons.org/prisma/888888" alt="Prisma" height="50" /></a>
    <a href="https://orm.drizzle.team/" target="_blank"><img style="margin: 10px" src="https://cdn.simpleicons.org/drizzle" alt="Drizzle ORM" height="50" /></a>
  </div>

</td>

<td valign="top" width="20%">

### DevOps & Testing
  <div align="center">
    <a href="https://www.linux.org/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/linux-original.svg" alt="Linux" height="50" /></a>
    <a href="https://www.debian.org/" target="_blank"><img style="margin: 10px" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/debian/debian-original.svg" alt="Debian" height="50" /></a>
    <a href="https://www.gnu.org/software/bash/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/gnu_bash-icon.svg" alt="Bash" height="50" /></a>
    <a href="https://www.gnu.org/software/make/" target="_blank"><img style="margin: 10px" src="https://cdn.simpleicons.org/gnu/888888" alt="GNU Make" height="50" /></a>
    <a href="https://github.com/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/git-scm-icon.svg" alt="Git" height="50" /></a>
    <a href="https://github.com/features/actions" target="_blank"><img style="margin: 10px" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg" alt="GitHub Actions" height="50" /></a>
    <a href="https://www.docker.com/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/docker-original-wordmark.svg" alt="Docker" height="50" /></a>
    <a href="https://kubernetes.io/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/kubernetes-icon.svg" alt="Kubernetes" height="50" /></a>
    <a href="https://cloud.google.com/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/google_cloud-icon.svg" alt="Google Cloud" height="50" /></a>
    <a href="https://playwright.dev/" target="_blank"><img style="margin: 10px" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/playwright/playwright-original.svg" alt="Playwright" height="50" /></a>
    <a href="https://brew.sh/" target="_blank"><img style="margin: 10px" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/homebrew/homebrew-original.svg" alt="Homebrew" height="50" /></a>
    <a href="https://grafana.com/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/grafana.png" alt="Grafana" height="50" /></a>
    <a href="https://www.elastic.co/kibana" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/kibana.png" alt="Kibana" height="50" /></a>
  </div>

</td>

<td valign="top" width="20%">

### Design & Multimedia
  <div align="center">
    <a href="https://www.adobe.com/products/photoshop.html" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/photoshop-plain.svg" alt="Photoshop" height="50" /></a>
    <a href="https://www.adobe.com/products/premiere.html" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/adobepremierepro.png" alt="Premiere Pro" height="50" /></a>
    <a href="https://www.adobe.com/products/illustrator.html" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/adobe_illustrator-icon.svg" alt="Illustrator" height="50" /></a>
    <a href="https://www.adobe.com/products/aftereffects.html" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/aftereffects.png" alt="After Effects" height="50" /></a>
    <a href="https://www.latex-project.org/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/latex.png" alt="LaTeX" height="50" /></a>
    <a href="https://www.figma.com/" target="_blank"><img style="margin: 10px" src="https://profilinator.rishav.dev/skills-assets/figma-icon.svg" alt="Figma" height="50" /></a>
  </div>

</td>
</tr> </table>
