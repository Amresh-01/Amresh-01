# Amresh Chaurasiya

[![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=flat-square&logo=About.me&logoColor=white)](https://www.amreshdev.me)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/amresh-chaurasiya-513421308/)
[![X (Twitter)](https://img.shields.io/badge/X-%23000000.svg?style=flat-square&logo=X&logoColor=white)](https://x.com/Amresh__01)
[![Email](https://img.shields.io/badge/Email-D14836?style=flat-square&logo=gmail&logoColor=white)](mailto:amresh.codes@gmail.com)

**Backend Engineer · Node.js · TypeScript · PostgreSQL · Prisma**

I build backend services in Node.js and TypeScript on PostgreSQL, and care most about data modeling and system design. I'm a founding engineer at OneyBT, a backend intern at Valoron Consulting, and a B.Tech CSE student at AKGEC. I also build LLM and RAG tooling, and I contribute fixes to open-source backend projects.

---

## Currently Working On

- **OneyBT**: founding engineer. <!-- TODO: add one line on what OneyBT does, and a link if it is public -->
- **Valoron Consulting**: backend intern, building a multi-tenant task-management platform (Node.js, TypeScript, PostgreSQL, Prisma).
- **Open source**: features and fixes in InsForge, Twenty, 0security and Inspect Robots (listed below).

---

## Open Source Contributions

**[InsForge](https://github.com/InsForge/InsForge)**: open-source backend platform (database, auth, storage, hosting) for agentic coding.

- [feat: multi-admin support for self-hosted dashboard](https://github.com/InsForge/InsForge/pull/1495): replaced the single env-var admin with a database-backed admin model, with bcrypt password hashing and root-only management endpoints. Merged into the `feat/multi-admin` integration branch.
- [fix: grant SELECT on system.database_backups to project_admin](https://github.com/InsForge/InsForge/pull/1563): added a migration that fixes the missing grant and sets default privileges so future `system` tables get it automatically.
- [fix: remove obsolete version attribute from docker-compose.yml](https://github.com/InsForge/InsForge/pull/1623): removed a Docker Compose V2 deprecation warning.

**[Twenty](https://github.com/twentyhq/twenty)**: open-source CRM.

- [fix: stamp MCP and AI Agent writes with FieldActorSource.AGENT](https://github.com/twentyhq/twenty/pull/22215): records written through MCP and the AI agent were tagged as workflow or manual writes, which broke loop-protection filters. They are now tagged `AGENT`, with tests.

**[0security](https://github.com/0sec-labs/0security)** (0sec-labs): open-source AI security agent (CLI, web console, GitHub Action).

- [feat(cli): calculate per-tool hashes and track changed tools on plugi…](https://github.com/0sec-labs/0security/pull/367): per-tool permission hashes, so a plugin update flags only the tools that changed instead of invalidating the whole package approval.
- [Feat/web per tool breakdown](https://github.com/0sec-labs/0security/pull/372): the plugin review step now shows changed, added and removed tools before approval.
- [fix(runtime): validate custom-provider usage and clarify workflow accounting errors](https://github.com/0sec-labs/0security/pull/313): validates token-usage receipts from custom models so cost ceilings stay enforced, and replaces a misleading error message.

**[Inspect Robots](https://github.com/robocurve/inspect-robots)** (RoboCurve): open-source evals for physical AI (LLM/VLA policies on real or simulated robot arms).

- [Reject non-string LLMAgentPolicy config options with a guided ConfigError](https://github.com/robocurve/inspect-robots/pull/170): bad `-P` values now fail early with a clear error instead of crashing later.
- [fix: success evaluation fallback, handle empty/dark float frames, and…](https://github.com/robocurve/inspect-robots/pull/41): Isaac Sim adapter fixes for success detection, image conversion and import errors.
- [docs: fix uv run note, stale Quickstart reference, and inline .env in…](https://github.com/robocurve/inspect-robots-yam/pull/57) (inspect-robots-yam): README corrections.

[All merged PRs →](https://github.com/search?q=is%3Apr+is%3Amerged+author%3AAmresh-01&type=pullrequests)

---

## Featured Projects

### [Graphsight Pro](https://github.com/Amresh-01/Graphsight)

Local-first RAG observability engine that shows which retrieved context was actually used ("Retrieved vs. Used"), using zero-cost lexical tracing to cut token bloat.<br>
**Stack:** Python · LangGraph · Pydantic · FastAPI · React<br>
[Live demo](https://graphsight.amreshdev.me) · [PyPI](https://pypi.org/project/graphsight-pro/)

### [CineSpot](https://github.com/Amresh-01/Movie-ticket)

Cinema ticket booking with a 3D auditorium view and zero double-booking, guaranteed by PostgreSQL pessimistic row locking.<br>
**Stack:** Node.js · TypeScript · PostgreSQL · React · Three.js<br>
[Live app](https://cinespot.amreshdev.me)

### PingGod <!-- TODO: repo is private (github.com/Amresh-01/PinGgod). Make it public and link it here, or remove this project. -->

Distributed uptime monitoring with Redis Streams worker queues, an incident state machine, and Next.js status pages.<br>
**Stack:** TypeScript · Express · Redis Streams · PostgreSQL · Next.js 15
<!-- TODO: live API https://pinggod-api.onrender.com returns 404 (Render: no server). Restore it and add the link back. -->

### [Canteeno](https://github.com/Amresh-01/Canteeno)

Canteen ordering backend with JWT auth, real-time order updates over WebSockets, and optimized MongoDB queries.<br>
**Stack:** Node.js · Express · MongoDB · WebSocket · Redis<br>
[Live app](https://canteeno-peach.vercel.app/)

### LetAgents <!-- TODO: github.com/Amresh-01/letagents does not exist, and letagents.dev links to github.com/Abhijitam01/letagents. Add the correct repo link and describe your role, or remove this project. -->

Cloud platform for autonomous coding agents, covering infrastructure provisioning, deployment and observability.<br>
**Stack:** Next.js · TypeScript · Drizzle ORM · PostgreSQL · Tailwind<br>
[Live site](https://letagents.dev)

---

## Focus Areas

- **Backend services and data modeling**: Node.js/TypeScript APIs on PostgreSQL (Valoron, CineSpot, InsForge).
- **Concurrency and correctness**: row locking, queues and real-time updates (CineSpot, Canteeno, PingGod).
- **Auth and permissions**: admin models, database grants and plugin approval (InsForge, 0security).
- **LLM/RAG systems**: retrieval observability and agent tooling (Graphsight, Twenty, Inspect Robots).

---

## Tech Stack

**Languages**&nbsp;
![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Python](https://img.shields.io/badge/-Python-3776AB?style=flat-square&logo=python&logoColor=white)

**Backend**&nbsp;
![Node.js](https://img.shields.io/badge/-Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/-Express-000000?style=flat-square&logo=express&logoColor=white)
![FastAPI](https://img.shields.io/badge/-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![WebSocket](https://img.shields.io/badge/-WebSocket-010101?style=flat-square&logo=socket.io&logoColor=white)

**Databases**&nbsp;
![PostgreSQL](https://img.shields.io/badge/-PostgreSQL-336791?style=flat-square&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/-Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white)
![MongoDB](https://img.shields.io/badge/-MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Redis](https://img.shields.io/badge/-Redis-DC382D?style=flat-square&logo=redis&logoColor=white)

**AI/ML**&nbsp;
![LangChain](https://img.shields.io/badge/-LangChain-1C3C3C?style=flat-square&logo=langchain&logoColor=white)
![LangGraph](https://img.shields.io/badge/-LangGraph-1C3C3C?style=flat-square&logo=langchain&logoColor=white)
![Pydantic](https://img.shields.io/badge/-Pydantic-E92063?style=flat-square&logo=pydantic&logoColor=white)

**DevOps**&nbsp;
![Docker](https://img.shields.io/badge/-Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Linux](https://img.shields.io/badge/-Linux-FCC624?style=flat-square&logo=linux&logoColor=black)
![Git](https://img.shields.io/badge/-Git-F05032?style=flat-square&logo=git&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/-GitHub_Actions-2088FF?style=flat-square&logo=github-actions&logoColor=white)

<!-- TODO: confirm whether you use these regularly. Add a badge back for any you do:
  Backend: NestJS, Django, Flask
  Databases: MySQL
  AI/ML: PyTorch, TensorFlow, scikit-learn, Hugging Face, OpenCV, Pandas, NumPy, Jupyter
  DevOps: AWS, Kubernetes, RabbitMQ, Prometheus, Grafana
  Languages: C, C++
  Frontend (no group for it now): React, Next.js, Tailwind CSS, HTML5, CSS3
  Tools: Postman, Swagger, GraphQL
-->
