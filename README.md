<p align="center">
  <img src="docs/banner.png" alt="Helm: quotes, tenders and hull checks, run by agents you approve" width="100%">
</p>

<p align="center">
  <b>Agent studio for marine design and engineering · Quotation Copilot · Tender Scout · Hull Rule Check</b><br>
  Helm gives estimators, bid teams and naval architects agents that do the reading, the pricing and the rule checks, and stops for a person before anything leaves the office.
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-19-191919">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.6-191919">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-6-191919">
  <img alt="React Router" src="https://img.shields.io/badge/React_Router-7-191919">
  <img alt="Google Cloud" src="https://img.shields.io/badge/Google_Cloud-planned-191919">
  <img alt="License" src="https://img.shields.io/badge/License-MIT-191919">
</p>

---

## Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Architecture](#architecture)
4. [Tech stack](#tech-stack)
5. [Local setup](#local-setup)
6. [Roadmap](#roadmap)
7. [License](#license)

## Overview

A marine design firm spends a large part of its week on the same three jobs: pricing repair and design work from its own rate sheets, reading tender portals for work that fits, and checking hull and structure drawings against the class rule book.

Helm puts an agent on each of those jobs. Every run follows the same path, from the enquiry, tender or drawing that starts it to an approval gate where a named person signs off. Nothing is sent to a client and no report is issued until that person approves it, and every step stays on record.

This first version is the **frontend only, running on mock data**, so the screens and the flow can be reviewed before the backend and the agents are built.

## Features

- **Landing page:** hero with a slow cross-fading gradient and film grain, a statement that lights up word by word as you scroll, an operating model with auto-advancing tabs and a card stack, three agent cards that widen on hover, a run diagram with a travelling step highlight, and an FAQ accordion.
- **App shell:** a sidebar with Ask and Workflows modes, recent chats with a filter menu, a get-started checklist, search and an account menu.
- **Home:** an "Ask Helm" prompt box with agent, mode, model and project pickers, suggested prompts, what is waiting on you, and recommended workflows.
- **Quotation Copilot:** the enquiry it was built from, a priced quote from the latest rate sheet with material and labour per line, a margin slider, and who approves it before it goes out.
- **Tender Scout:** a tender table sorted by fit, with status filters, search and a side drawer showing why each tender fits and the documents a bid needs.
- **Hull Rule Check:** each item on a drawing with its required value, the value on the drawing and the rule clause, plus the drawing and rule book the check used.
- **Workflow templates and editor:** ready-made workflows, and a canvas of trigger, agent, action, approval and if / else steps with a settings panel for each step.
- **Runs and approvals:** every run with its cost and progress, a step-by-step timeline, and an inbox of quotes and reports waiting for sign-off.
- **Projects, agents, integrations and knowledge:** one card per vessel or client job, the Helm agents, connected tools, and the rule books, rate sheets and past quotes agents read.
- **Settings:** profile, appearance, organisation, members and usage.

## Architecture

<p align="center">
  <img src="docs/architecture.svg" alt="Helm architecture: the estimation team sends an enquiry and Excel rate sheet to the Helm studio, which sends a run request to the API on Cloud Run in Google Cloud. The API picks the Quotation Copilot, Tender Scout or Hull Rule Check agent, which reads rates and rules from Cloud SQL and Cloud Storage; Cloud Scheduler starts the daily tender scan. Each agent sends a draft to the approval gate, where the commercial head or naval architect signs off, and the approved result comes back to the studio" width="100%">
</p>

1. **Work comes in:** an enquiry with the Excel rate sheet, a hull drawing, or the daily tender scan.
2. **Helm studio:** starts the run and shows each step as the agents work. Built today, on mock data.
3. **API:** a FastAPI service on Cloud Run checks the request and hands it to the right agent.
4. **Agent works:** one LangGraph agent per job, Quotation Copilot, Tender Scout or Hull Rule Check, reading rates and rules from Cloud SQL and Cloud Storage.
5. **Approval gate:** the commercial head or naval architect signs off, or sends the draft back to the agent for changes.
6. **Result in studio:** the priced quote, tender shortlist or compliance report comes back to the team, with the whole run kept on record.

## Tech stack

| Tool | What it does in Helm |
|---|---|
| React 19 + TypeScript | Studio and landing page UI |
| Vite 6 | Development server and production build |
| React Router 7 | Landing page and nested studio routes |
| CSS custom properties | One theme, one type scale and one motion spec shared by every screen |
| Geist and Geist Mono | Interface and label fonts |
| FastAPI, LangGraph, Cloud Run, Cloud SQL, Cloud Storage | Planned backend on Google Cloud |

## Local setup

You need Node.js 20 or newer.

1. Clone the repository:

   ```bash
   git clone https://github.com/FlemingJohn/Helm-AI.git
   cd Helm-AI/frontend
   ```

2. Install the packages:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the address Vite prints, usually `http://localhost:5173`. The studio is at `/studio`.

To check a production build, run `npm run build` and then `npm run preview`.

## Roadmap

1. Frontend with mock data (this version)
2. Backend on Cloud Run with FastAPI and Pydantic models matching the frontend types
3. Quotation Copilot agent reading the uploaded rate sheets
4. Tender Scout daily scan
5. Hull Rule Check against the hull and structure rule chapters

## License

[MIT](LICENSE) © 2026 Fleming John
