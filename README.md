<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f2027,50:203a43,100:2c5364&height=170&section=header&text=Amresh%20Chaurasiya&fontColor=ffffff&fontSize=44&fontAlignY=35&desc=Backend%20Engineer&descAlignY=58&descSize=18" alt="Amresh Chaurasiya" width="100%" />

<a href="https://www.amreshdev.me">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=1000&color=36BCF7&center=true&vCenter=true&width=620&lines=Backend+Engineer+%C2%B7+Node.js+%C2%B7+TypeScript+%C2%B7+PostgreSQL;Founding+Engineer+%40+OneyBT;Backend+Intern+%40+Valoron+Consulting;Building+LLM+%26+RAG+tooling;Open-source+contributor" alt="Typing intro" />
</a>

<br />

[![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=About.me&logoColor=white)](https://www.amreshdev.me)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/amresh-chaurasiya-513421308/)
[![X (Twitter)](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=X&logoColor=white)](https://x.com/Amresh__01)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:amresh.codes@gmail.com)
[![Profile views](https://komarev.com/ghpvc/?username=Amresh-01&style=for-the-badge&color=2c5364&label=Profile+views)](https://github.com/Amresh-01)

</div>

## 👋 About Me

I build backend services in Node.js and TypeScript on PostgreSQL, and care most about data modeling and system design. I'm a founding engineer at OneyBT, a backend intern at Valoron Consulting, and a B.Tech CSE student at AKGEC. I also build LLM and RAG tooling, and I contribute fixes to open-source backend projects.

## 🚀 Currently Working On

- 🏗️ **OneyBT**: founding engineer. <!-- TODO: add one line on what OneyBT does, and a link if it is public -->
- 🧩 **Valoron Consulting**: backend intern, building a multi-tenant task-management platform (Node.js, TypeScript, PostgreSQL, Prisma).
- 🌍 **Open source**: features and fixes in InsForge, Twenty, 0security and Inspect Robots (listed below).

---

## 🌱 Open Source Contributions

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

[![All merged PRs](https://img.shields.io/badge/All_merged_PRs-%E2%86%92-2c5364?style=for-the-badge&logo=github&logoColor=white)](https://github.com/search?q=is%3Apr+is%3Amerged+author%3AAmresh-01&type=pullrequests)

---

## 🛠️ Featured Projects

### 🔍 [Graphsight Pro](https://github.com/Amresh-01/Graphsight)

Local-first RAG observability engine that shows which retrieved context was actually used ("Retrieved vs. Used"), using zero-cost lexical tracing to cut token bloat.<br>
**Stack:** Python · LangGraph · Pydantic · FastAPI · React<br>
[![Live demo](https://img.shields.io/badge/Live_demo-36BCF7?style=flat-square&logo=vercel&logoColor=white)](https://graphsight.amreshdev.me)
[![PyPI](https://img.shields.io/badge/PyPI-graphsight--pro-3775A9?style=flat-square&logo=pypi&logoColor=white)](https://pypi.org/project/graphsight-pro/)

### 🎬 [CineSpot](https://github.com/Amresh-01/Movie-ticket)

Cinema ticket booking with a 3D auditorium view and zero double-booking, guaranteed by PostgreSQL pessimistic row locking.<br>
**Stack:** Node.js · TypeScript · PostgreSQL · React · Three.js<br>
[![Live app](https://img.shields.io/badge/Live_app-36BCF7?style=flat-square&logo=vercel&logoColor=white)](https://cinespot.amreshdev.me)

### 📡 PingGod <!-- TODO: repo is private (github.com/Amresh-01/PinGgod). Make it public and link it here, or remove this project. -->

Distributed uptime monitoring with Redis Streams worker queues, an incident state machine, and Next.js status pages.<br>
**Stack:** TypeScript · Express · Redis Streams · PostgreSQL · Next.js 15
<!-- TODO: live API https://pinggod-api.onrender.com returns 404 (Render: no server). Restore it and add the link back. -->

### 🍽️ [Canteeno](https://github.com/Amresh-01/Canteeno)

Canteen ordering backend with JWT auth, real-time order updates over WebSockets, and optimized MongoDB queries.<br>
**Stack:** Node.js · Express · MongoDB · WebSocket · Redis<br>
[![Live app](https://img.shields.io/badge/Live_app-36BCF7?style=flat-square&logo=vercel&logoColor=white)](https://canteeno-peach.vercel.app/)

### 🤖 LetAgents <!-- TODO: github.com/Amresh-01/letagents does not exist, and letagents.dev links to github.com/Abhijitam01/letagents. Add the correct repo link and describe your role, or remove this project. -->

Cloud platform for autonomous coding agents, covering infrastructure provisioning, deployment and observability.<br>
**Stack:** Next.js · TypeScript · Drizzle ORM · PostgreSQL · Tailwind<br>
[![Live site](https://img.shields.io/badge/Live_site-36BCF7?style=flat-square&logo=vercel&logoColor=white)](https://letagents.dev)

---

## 🎯 Focus Areas

- **Backend services and data modeling**: Node.js/TypeScript APIs on PostgreSQL (Valoron, CineSpot, InsForge).
- **Concurrency and correctness**: row locking, queues and real-time updates (CineSpot, Canteeno, PingGod).
- **Auth and permissions**: admin models, database grants and plugin approval (InsForge, 0security).
- **LLM/RAG systems**: retrieval observability and agent tooling (Graphsight, Twenty, Inspect Robots).

---

## 🧰 Tech Stack

<table>
<tr>
<td width="18%"><b>Languages</b></td>
<td>
<img src="https://img.shields.io/badge/-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />
<img src="https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />
<img src="https://img.shields.io/badge/-Python-3776AB?style=flat-square&logo=python&logoColor=white" />
<img src="https://img.shields.io/badge/-Java-007396?style=flat-square&logo=java&logoColor=white" />
<img src="https://img.shields.io/badge/-C-A8B9CC?style=flat-square&logo=c&logoColor=black" />
<img src="https://img.shields.io/badge/-C%2B%2B-00599C?style=flat-square&logo=c%2B%2B&logoColor=white" />
<img src="https://img.shields.io/badge/-Go-00ADD8?style=flat-square&logo=go&logoColor=white" />
</td>
</tr>

<tr>
<td><b>Frontend</b></td>
<td>
<img src="https://img.shields.io/badge/-React-61DAFB?style=flat-square&logo=react&logoColor=black" />
<img src="https://img.shields.io/badge/-Next.js-000000?style=flat-square&logo=next.js&logoColor=white" />
<img src="https://img.shields.io/badge/-HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" />
<img src="https://img.shields.io/badge/-CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" />
<img src="https://img.shields.io/badge/-TailwindCSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white" />
</td>
</tr>

<tr>
<td><b>Backend</b></td>
<td>
<img src="https://img.shields.io/badge/-Node.js-339933?style=flat-square&logo=node.js&logoColor=white" />
<img src="https://img.shields.io/badge/-Express-000000?style=flat-square&logo=express&logoColor=white" />
<img src="https://img.shields.io/badge/-NestJS-E0234E?style=flat-square&logo=nestjs&logoColor=white" />
<img src="https://img.shields.io/badge/-Django-092E20?style=flat-square&logo=django&logoColor=white" />
<img src="https://img.shields.io/badge/-Flask-000000?style=flat-square&logo=flask&logoColor=white" />
<img src="https://img.shields.io/badge/-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" />
</td>
</tr>

<tr>
<td><b>Databases & ORMs</b></td>
<td>
<img src="https://img.shields.io/badge/-PostgreSQL-336791?style=flat-square&logo=postgresql&logoColor=white" />
<img src="https://img.shields.io/badge/-Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white" />
<img src="https://img.shields.io/badge/-MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white" />
<img src="https://img.shields.io/badge/-MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white" />
<img src="https://img.shields.io/badge/-Redis-DC382D?style=flat-square&logo=redis&logoColor=white" />
</td>
</tr>

<tr>
<td><b>DevOps & Cloud</b></td>
<td>
<img src="https://img.shields.io/badge/-Docker-2496ED?style=flat-square&logo=docker&logoColor=white" />
<img src="https://img.shields.io/badge/-Kubernetes-326CE5?style=flat-square&logo=kubernetes&logoColor=white" />
<img src="https://img.shields.io/badge/-AWS-232F3E?style=flat-square&logo=amazon-aws&logoColor=white" />
<img src="https://img.shields.io/badge/-Linux-FCC624?style=flat-square&logo=linux&logoColor=black" />
<img src="https://img.shields.io/badge/-Git-F05032?style=flat-square&logo=git&logoColor=white" />
<img src="https://img.shields.io/badge/-GitHub_Actions-2088FF?style=flat-square&logo=github-actions&logoColor=white" />
<img src="https://img.shields.io/badge/-Jenkins-D24939?style=flat-square&logo=jenkins&logoColor=white" />
<img src="https://img.shields.io/badge/-Terraform-7B42BC?style=flat-square&logo=terraform&logoColor=white" />
</td>
</tr>

<tr>
<td><b>AI/ML & Data Science</b></td>
<td>
<img src="https://img.shields.io/badge/-TensorFlow-FF6F00?style=flat-square&logo=tensorflow&logoColor=white" />
<img src="https://img.shields.io/badge/-PyTorch-EE4C2C?style=flat-square&logo=pytorch&logoColor=white" />
<img src="https://img.shields.io/badge/-scikit--learn-F7931E?style=flat-square&logo=scikit-learn&logoColor=white" />
<img src="https://img.shields.io/badge/-OpenCV-5C3EE8?style=flat-square&logo=opencv&logoColor=white" />
<img src="https://img.shields.io/badge/-Hugging_Face-FFD21E?style=flat-square&logo=huggingface&logoColor=black" />
<img src="https://img.shields.io/badge/-LangChain-1C3C3C?style=flat-square&logo=langchain&logoColor=white" />
<img src="https://img.shields.io/badge/-LangGraph-1C3C3C?style=flat-square&logo=langchain&logoColor=white" />
<img src="https://img.shields.io/badge/-Pydantic-E92063?style=flat-square&logo=pydantic&logoColor=white" />
<img src="https://img.shields.io/badge/-Pandas-150458?style=flat-square&logo=pandas&logoColor=white" />
<img src="https://img.shields.io/badge/-NumPy-013243?style=flat-square&logo=numpy&logoColor=white" />
<img src="https://img.shields.io/badge/-Jupyter-F37626?style=flat-square&logo=jupyter&logoColor=white" />
</td>
</tr>

<tr>
<td><b>Message Queues</b></td>
<td>
<img src="https://img.shields.io/badge/-RabbitMQ-FF6600?style=flat-square&logo=rabbitmq&logoColor=white" />
<img src="https://img.shields.io/badge/-Apache_Kafka-231F20?style=flat-square&logo=apache-kafka&logoColor=white" />
<img src="https://img.shields.io/badge/-Redis_Streams-FF4438?style=flat-square&logo=redis&logoColor=white" />
</td>
</tr>

<tr>
<td><b>Monitoring</b></td>
<td>
<img src="https://img.shields.io/badge/-Prometheus-E6522C?style=flat-square&logo=prometheus&logoColor=white" />
<img src="https://img.shields.io/badge/-Grafana-F46800?style=flat-square&logo=grafana&logoColor=white" />
<img src="https://img.shields.io/badge/-Datadog-632CA6?style=flat-square&logo=datadog&logoColor=white" />
<img src="https://img.shields.io/badge/-New_Relic-1CB1C1?style=flat-square&logo=new-relic&logoColor=white" />
</td>
</tr>

<tr>
<td><b>Tools & Others</b></td>
<td>
<img src="https://img.shields.io/badge/-Postman-FF6C37?style=flat-square&logo=postman&logoColor=white" />
<img src="https://img.shields.io/badge/-Swagger-85EA2D?style=flat-square&logo=swagger&logoColor=black" />
<img src="https://img.shields.io/badge/-WebSocket-010101?style=flat-square&logo=socket.io&logoColor=white" />
<img src="https://img.shields.io/badge/-GraphQL-E10098?style=flat-square&logo=graphql&logoColor=white" />
<img src="https://img.shields.io/badge/-gRPC-4285F4?style=flat-square&logo=grpc&logoColor=white" />
</td>
</tr>
</table>

---

## 📊 GitHub Activity

<div align="center">

<img src="https://streak-stats.demolab.com?user=Amresh-01&theme=tokyonight&hide_border=true&background=0D1117" alt="GitHub streak" />

</div>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2c5364,50:203a43,100:0f2027&height=110&section=footer" alt="" width="100%" />
