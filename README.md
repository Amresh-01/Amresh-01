# Amresh Chaurasiya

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
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [PR-5: Distinguish API failures from missing and empty states](https://github.com/Amresh-01/Movie-ticket/pull/4) · 2026-12-05
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [Measure the 500-customer flash-sale workload](https://github.com/Amresh-01/Movie-ticket/pull/5) · 2026-12-05
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [Gate Render startup on the Neon migration cutover](https://github.com/Amresh-01/Movie-ticket/pull/3) · 2026-12-05
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [PR-1: Exercise booking invariants against PostgreSQL](https://github.com/Amresh-01/Movie-ticket/pull/2) · 2026-12-04
- **[Amresh-01/Movie-ticket](https://github.com/Amresh-01/Movie-ticket)**: [PR-0: Harden API configuration and remove demo credentials](https://github.com/Amresh-01/Movie-ticket/pull/1) · 2026-12-04
- **[Amresh-01/Graphsight](https://github.com/Amresh-01/Graphsight)**: [Gate PyPI release on tests and wheel smoke test](https://github.com/Amresh-01/Graphsight/pull/4) · 2026-12-04
<!--SHIPPED:END-->

[All my merged PRs →](https://github.com/search?q=author%3AAmresh-01+is%3Apr+is%3Amerged+-user%3AAmresh-01&type=pullrequests)

<!--UPDATED:START-->
<sub>Auto-updated by a GitHub Action on 2026-12-08.</sub>
<!--UPDATED:END-->

---

## Stack I use daily
**Backend:** TypeScript · Node.js · PostgreSQL · Prisma · Redis · FastAPI · Docker  
**AI / ML:** Python · PyTorch · scikit-learn · pandas · LangGraph · LlamaIndex
