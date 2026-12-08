# Amresh Chaurasiya

Backend engineer. I build systems that stay correct under load: PostgreSQL concurrency, job queues, and AI infra.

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

## Open source highlights

| Project | What I shipped |
|---|---|
| **[Twenty](https://github.com/twentyhq/twenty)** (open-source CRM) | Records written by MCP and AI agents are now stamped with the agent as their source ([#22215](https://github.com/twentyhq/twenty/pull/22215)) |
| **[InsForge](https://github.com/InsForge/InsForge)** (backend for AI coding agents) | Multi-admin support for self-hosted dashboards: database-backed admins, bcrypt, soft-delete, timing-safe credential checks ([#1495](https://github.com/InsForge/InsForge/pull/1495)) · Postgres permission fix for backups ([#1563](https://github.com/InsForge/InsForge/pull/1563)) · [#1623](https://github.com/InsForge/InsForge/pull/1623) |
| **[0security](https://github.com/0sec-labs/0security)** (AI security harness) | Per-tool hashing and change tracking for plugins ([#367](https://github.com/0sec-labs/0security/pull/367)), per-tool breakdown in the web UI ([#372](https://github.com/0sec-labs/0security/pull/372)), custom-provider usage validation ([#313](https://github.com/0sec-labs/0security/pull/313)) |
| **[RoboCurve inspect-robots](https://github.com/robocurve/inspect-robots)** (eval framework for robot/VLA models) | Success-evaluation fallback and handling of empty/dark frames ([#41](https://github.com/robocurve/inspect-robots/pull/41)), guided config errors ([#170](https://github.com/robocurve/inspect-robots/pull/170)) |

---

## Live activity

**Latest merged PRs in other projects**
<!--OSS:START-->
<!--OSS:END-->

**In review right now**
<!--REVIEW:START-->
<!--REVIEW:END-->

**Recently shipped in my own projects**
<!--SHIPPED:START-->
<!--SHIPPED:END-->

[All my merged PRs →](https://github.com/search?q=author%3AAmresh-01+is%3Apr+is%3Amerged+-user%3AAmresh-01&type=pullrequests)

<!--UPDATED:START-->
<!--UPDATED:END-->

---

## Stack I use daily
TypeScript · Node.js · PostgreSQL · Prisma · Redis · Python · FastAPI · Docker
