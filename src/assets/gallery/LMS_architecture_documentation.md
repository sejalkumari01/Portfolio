# LMS Platform Ultimate Technical Architecture Documentation

## 1. Executive Summary
The LMS Platform is a comprehensive educational content delivery and management system designed to support gamified, interactive learning. It enables administrators and teachers to author complex, localized, and curriculum-specific exercises, which are then seamlessly delivered to students through a gamified frontend. The system relies on a central Oracle Database exposed via Oracle REST Data Services (ORDS) to serve two distinct Single Page Applications (SPAs): a React-based Admin Dashboard and a Next.js-based Student LMS.

## 2. System Overview
The LMS ecosystem consists of three major architectural layers:
- **LMS Admin Dashboard (React)**: Where learning content is created, managed, and approved. Used by administrators and internal staff.
- **LMS Student System (Next.js)**: Where content is consumed, and exercises are attempted. Used by students.
- **LMS Backend/API (Oracle ORDS)**: The centralized API and persistence layer that handles authentication, data storage, and progress tracking.

```text
                    ┌─────────────────────────┐
                    │     ADMIN / TEACHER     │
                    └────────────┬────────────┘
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │    LMS ADMIN DASHBOARD  │
                    │   React SPA (Bootstrap) │
                    └────────────┬────────────┘
                                 │
                         APIs / HTTP (Axios)
                                 │
                                 ▼
                    ┌─────────────────────────┐
                    │ LMS BACKEND/API (ORDS)  │
                    └────────────┬────────────┘
                                 │
                    ┌────────────┴────────────┐
                    ▼                         ▼
             Oracle Database            File/Media Storage
                    │
                    │
                    ▼
             ┌─────────────────┐
             │ LMS STUDENT APP │
             │    Next.js      │
             └────────┬────────┘
                      │
                      ▼
                 Student/User
```

## 3. System Boundaries
| Responsibility | Admin Dashboard | Student LMS | Backend / ORDS |
|---|---|---|---|
| **Authentication** | Staff Login, Permissions | Student Login/Register | Verifies Credentials, Generates Tokens |
| **User management** | Manages Staff & Students | Manages Own Profile | Stores Roles, Profiles, Credentials |
| **Curriculum management**| Creates Cards/Subcards | Consumes Config | Stores Hierarchies |
| **Exercise authoring** | Creates/Edits JSON | N/A | Stores `ACTIVITY_DATA` |
| **Exercise preview** | Simulates Student App | N/A | N/A |
| **Exercise execution** | N/A | Renders gamified UIs | Streams chunks of JSON |
| **Progress tracking** | Views analytics | Displays localized progress | Calculates/Stores attempts & scores |
| **Approvals** | Approves/Rejects Queue | N/A | State machine (`LMS_APPROVAL_QUEUE`) |
| **Content publishing** | Submits content changes | Consumes published data | Enforces state |

## 4. Technology Stack

### Frontend: Admin Dashboard
- **Framework**: React 18
- **Routing**: `react-router-dom` v6
- **State/Forms**: `react-redux`, `redux-saga`, `formik`, `yup`
- **Styling**: `reactstrap` (Bootstrap 5), Sass
- **UI/Charts**: `apexcharts`, `chart.js`, `echarts`, `sweetalert2`
- **Editors**: `@ckeditor/ckeditor5-react`, `react-draft-wysiwyg`
- **HTTP**: `axios`

### Frontend: Student LMS
- **Framework**: Next.js (v16.0.5) / React 19.2
- **Routing**: Next.js App/Pages Router
- **State/Forms**: React State, Context, `localStorage`
- **Styling**: `styled-components`, raw CSS/Modules
- **Animation/Gamification**: `framer-motion`, `canvas-confetti`, `three`, `@react-three/fiber`
- **Icons**: `lucide-react`
- **HTTP**: `axios`

### Backend/API
- **Platform**: Oracle REST Data Services (ORDS)
- **Language**: PL/SQL
- **Database**: Oracle Database
- **API Architecture**: RESTful endpoints returning JSON (and chunked CLOBs)
- **Authentication**: Custom tokenization and hashing (`STANDARD_HASH(..., 'SHA256')`)

### Infrastructure
- `INFERRED FROM CODE`: Vercel or Node server for Next.js, standard static hosting for React Admin, Oracle Cloud / On-Premise for ORDS.

## 5. Repository Architecture

### Admin Dashboard (`lms dashboard/`)
```text
├── src/
│   ├── assets/       # Images, icons, static assets
│   ├── components/   # Shared UI (Breadcrumbs, Modals, Topbar)
│   ├── helpers/      # API configurations (api_helper.js, url_helper.js)
│   ├── pages/        # Route components (Dashboard, Authentication, Exercise-Management)
│   └── routes/       # Protected and Public route definitions
```
**Responsibility**: A traditional monolithic React SPA. `pages/Exercise-Management` contains massive domain logic for authoring.

### Student LMS (`lms system/`)
```text
├── comps/
│   ├── acts/         # The core activity engine components (McqAct.js, BalloonPopAct.js)
│   ├── Playlist.js   # Orchestrator for loading acts sequentially
│   └── curriculumViews/
├── pages/
│   ├── index.js      # Auth entry point
│   ├── home.js       # Carousel dashboard
│   └── p/[...slug].js# Dynamic activity route
├── utils/            # apiService.js
└── konzeptes/        # Data, SVGs, audio, playlists
```
**Responsibility**: A highly optimized Next.js app focused on responsive gamification and media delivery.

## 6. Frontend Architecture
Both applications follow a clear separation of concerns, though executed differently.
- **Admin Dashboard**: Follows a standard Redux-patterned SPA. Routes define the `Page` -> Redux actions fetch data -> `Feature Component` renders form via Formik -> Payload is POSTed.
- **Student LMS**: Relies heavily on local component state and `framer-motion` for visual transitions. The architecture is hierarchical:
  `Page (home.js)` -> `Service (apiService)` -> `Dynamic Route (p/[id])` -> `Orchestrator (Playlist.js)` -> `Renderer (acts/McqAct.js)`.

*Architectural Difference*: Admin is heavily global-state driven (Redux), while Student LMS is localized and prop-drilled, optimizing for isolated gamified instances.

## 7. Admin Dashboard Architecture
- **Authentication**: `Login.js`. Dispatches to Redux. Supports JWT or localized token storage.
- **Dashboard**: Aggregates curriculum analytics using `apexcharts`.
- **Exercise Management**: The core authoring suite. `Exercise-list.js` lists items, `Exercise-detail.js` configures them. Contains specific sections (e.g., `BalloonPopSection.js`) that mimic the configuration JSON structure needed by the backend.
- **Approval Queue**: `ApprovalQueue/index.js`. Fetches from `/admin/approval-queue`. Renders tables allowing staff to approve JSON diffs (`oldData` vs `newData`).

## 8. Exercise Management Architecture
**Exercise Lifecycle**:
`Create (Admin)` -> `Configure (Formik/Section.js)` -> `Save (POST to /admin)` -> `Approval Queue` -> `Publish (ACTIVITY_DATA)` -> `Consume (Student API)`.

**Discovered Activities**:
| Exercise Type | Admin Component | Student Component | Data Model |
|---|---|---|---|
| MCQ | `MCQSection.js` | `McqAct.js` | Question text, Option Array, Correct Index |
| Balloon Pop | `BalloonPopSection.js` | `BalloonPopAct.js` | Words array, distractors |
| Sudoku | `SudokuSection.js` | `SudokuAct.js` | Grid matrix, missing cells |
| Crossword | `CrosswordSection.js` | `CrosswordAct.js` | Coordinates, clues, answers |
| Drag & Drop | `DragAndDropSection.js` | `DragDropAct.js` | Targets, draggable items |
| Memory Flip | `MemoryFlipSection.js` | `MemoryFlipAct.js` | Pairs of images/text |
| Word Search | `WordSearchSection.js` | `WordSearchAct.js` | Grid matrix, target words |
| Rocket Fuel | `RocketFuelSection.js` | `RocketFuelAct.js` | Gamified quiz config |
| Word Climb | `WordClimbSection.js` | `WordClimbAct.js` | Ladder-style config |
| Match Pairs | `MatchPairSection.js` | `MatchPairs.js` | Paired items |

## 9. Student LMS Architecture
**Authentication**:
Handled in `pages/index.js`. Validates via `apiService.login`. Stores profile in `localStorage` (`grade`, `curriculum`, `language`).
**State Handling**:
The app relies on `sessionStorage` and `localStorage` to persist the user's localized state, avoiding heavy Redux implementations for a lightweight runtime.

## 10. Playlist & Activity Engine
The most critical architectural component in the student app.
- **Route**: `pages/p/[...slug].js`
- **Orchestrator**: `Playlist.js`. It receives a JSON array of activity objects. It manages the `currentIndex`, tracks which activities are completed, and dynamically renders the child component based on the `type` field in the JSON (e.g., `if (type === 'MCQ') return <McqAct />`).
- **Completion**: Once a child component calls `onComplete()`, `Playlist.js` evaluates the score, reports to the backend, and slides to the next activity.

## 11. Activity Component Architecture
Inside `comps/acts/`, activities share a loose interface rather than a strict class inheritance.
- **Common Props**: `data` (the JSON config), `onComplete` (callback), `onFail` (callback).
- **Audio Feedback**: Imports shared assets (`Excellent.mp3`, `School.mp3`).
- **State**: Each component maintains its own local state (e.g., selected indices, drag positions) independent of the global app.

## 12. API Architecture (ORDS)
| API | Method | Caller | Purpose |
|---|---|---|---|
| `/activity/data` | GET | Student `home.js` | Fetches filtered curriculum cards & TOC |
| `/activity/detail/:id` | GET | Student `[...slug].js`| Streams huge JSON payloads chunked |
| `/admin/auth/login` | POST | Admin `Login.js` | Authenticates staff and returns RBAC array |
| `/admin/approval-queue` | GET/POST | Admin `ApprovalQueue`| Fetches/Applies approvals via diffs |
| `/admin/list` | GET | Admin `Exercise-list` | Fetches raw table of authored activities |

## 13. Data Architecture
`CONFIRMED DATABASE STRUCTURE`
- **Users**: `LMS_ADMINS`, `LMS_STAFF` (RBAC handled via `permissions_json`).
- **Content Hierarchy**: `APP_CURRICULUM` -> `APP_GRADES` -> `CURRICULUM_CARDS` -> `grammar_subcards` -> `ACTIVITIES`.
- **Payloads**: `ACTIVITY_DATA` (Stores the massive dynamic JSON configurations as `CLOB`s).
- **Governance**: `LMS_APPROVAL_QUEUE` (Stores `old_data_json`, `new_data_json`, `status`).

## 14. End-to-End Content Lifecycle
1. Admin opens `Exercise-detail.js`.
2. Admin configures a "Balloon Pop" game.
3. React translates form data into JSON.
4. Axios POSTs to ORDS `/admin/content`.
5. ORDS creates a `PENDING` record in `LMS_APPROVAL_QUEUE`.
6. Senior Staff approves via Admin Dashboard.
7. ORDS triggers logic to update `ACTIVITY_DATA`.
8. Student logs in. `home.js` requests `/activity/data`.
9. Next.js filters payload, user selects card.
10. `Playlist.js` requests `/activity/detail/:id`.
11. `BalloonPopAct.js` renders the UI from the JSON.
12. Student wins, `Playlist.js` posts score to `/activity/progress`.

## 15. Admin Preview Architecture
`INFERRED FROM CODE`: The Admin Dashboard has a `PreviewPopup.js` and `PreviewErrorBoundary.js`. It attempts to render a localized version of the Next.js `acts` components inside the React SPA to let teachers test their JSON payload before publishing. 
*Architectural Risk*: This implies code duplication. The `acts` components must be kept in sync between the Next.js repo and the React Admin repo, leading to high maintenance overhead.

## 16. Authentication & Authorization
- **Student**: Token stored in `localStorage`. Backend validates profile strings (Grade/Curriculum).
- **Admin**: ORDS uses `RAWTOHEX(STANDARD_HASH(password, 'SHA256'))`. Returns a granular JSON permission matrix (e.g., `"Dashboard": "1,0,0,0,0,0"`) mapped to the UI.

## 17. State Management
- **Admin**: Heavy `Redux` / `Sagas`. Ideal for complex data tables and cross-component form states.
- **Student**: React `useState`/`useContext` + `localStorage`. Highly decentralized. The `Playlist` acts as the source of truth for the current session.

## 18. Error Handling
- **Backend**: `api_security_pkg.handle_error()` wraps all ORDS endpoints, ensuring DB errors are caught and returned as clean JSON.
- **Frontend**: Custom `ErrorBoundary.js` and `GlobalErrorPopup.js` in Student LMS. Admin uses generic `toastr` / `SweetAlert2` notifications. 

## 19. Performance Architecture
- **Chunked Streaming**: The backend explicitly chunks large JSON payloads using `DBMS_LOB.SUBSTR` inside loops to prevent `ORA-06502 Buffer Overflow` errors. This is a critical architectural decision for handling heavy game data.
- **Next.js Preloading**: `DelayLoader.js` implies the student app attempts to lazy-load or preload large media assets before starting a playlist.

## 20. Security Architecture
- **CORS**: ORDS strictly defines `p_origins_allowed`.
- **SQL Injection**: Handled natively by Oracle bind variables (`:id`, `:grade`).
- **XSS**: Depends heavily on React/Next.js sanitization. `DangerouslySetInnerHTML` should be audited in `acts`.
- **Hashing**: Uses standard SHA256 without explicit mention of salting in the viewed code.

## 21. Dependency Architecture
- Both apps use `axios`. 
- **Student LMS** heavily relies on `styled-components` and `framer-motion` for complex game animations. It also brings in `three` and `@react-three/fiber`, indicating 3D gamification capabilities.
- **Admin** relies on `ckeditor` and `draft-js` for rich text generation.

## 22. Routing Architecture
- **Admin**: `/login`, `/dashboard`, `/Exercise-type`, `/Exercise-detail/:id`, `/approval-queue`.
- **Student**: `/`, `/home`, `/p/[...slug]` (The dynamic catch-all route that initializes the Playlist engine).

## 23. Cross-Application Integration
The applications share **no code**, only **data contracts**. The JSON schema crafted by Admin's `Section.js` components is the absolute truth that the Student's `Act.js` components must parse. If an Admin field changes, the Student app will crash unless updated simultaneously.

## 24. Business Domain Model
```text
Platform 
 ├── Users (Staff / Students)
 └── Curriculum
      ├── Grade (e.g., Primary 1)
      └── Language (e.g., French)
           └── Cards (e.g., Grammar)
                └── Topics / Subcards
                     └── Activities (Metadata)
                          └── Activity Data (JSON Payloads)
                               └── Approval Queues
```

## 25. User Journeys
### Journey: Student Home Loading
`Student` -> `Visits /home` -> `Next.js reads localStorage (Grade/Lang)` -> `GET /activity/data?grade=X&lang=Y` -> `ORDS Backend` -> `DB SELECT from ACTIVITIES` -> `Returns JSON Grid` -> `Next.js framer-motion renders Carousel`.

## 26. Sequence Diagrams
```mermaid
sequenceDiagram
    actor Admin
    participant AdminDashboard
    participant ORDS_API
    participant OracleDB

    Admin->>AdminDashboard: Edits Balloon Pop JSON
    AdminDashboard->>ORDS_API: POST /admin/content
    ORDS_API->>OracleDB: INSERT INTO LMS_APPROVAL_QUEUE
    OracleDB-->>ORDS_API: Success
    ORDS_API-->>AdminDashboard: PENDING Approval
```

## 27. Component Interaction Diagrams
(Playlist Orchestration)
```text
[pages/p/[slug].js]
       │
       ▼
 [Playlist.js] ──► Reads JSON ──► Detects Type: "BalloonPop"
       │
       ▼
[BalloonPopAct.js] ──► Mounts ──► Student Interacts ──► Calls onComplete()
       │
       ▲
 [Playlist.js] ◄── Updates Score ──► Loads Next Component
```

## 28. Deployment Architecture
`UNKNOWN` infrastructure setup. Likely a hybrid model: Oracle DB/ORDS hosted on Oracle Cloud Infrastructure (OCI) or on-premise, while Next.js is deployed to Vercel/Node clusters, and Admin SPA deployed to standard CDN/S3/Nginx.

## 29. Observability
`NOT VERIFIED`. The codebase shows console.logs and standard SweetAlert popups. Robust logging, APM (like Datadog/NewRelic), and structured server logging are likely handled at the ORDS/Oracle layer, but frontend observability is minimal.

## 30. Testing Architecture
`INFERRED FROM CODE`: `package.json` reveals `@testing-library/react` and `jest` for the Admin Dashboard. Test coverage appears standard for React, but E2E tests (Cypress/Playwright) evaluating the complex gamified canvas interactions in the Next.js app are `UNKNOWN`.

## 31. Technical Debt
| Issue | Risk | Recommended Action |
|---|---|---|
| **Duplicated Preview Logic** | High | Admin Preview must perfectly mirror Student Next.js UIs. Extract `comps/acts` into a shared NPM package/monorepo. |
| **CLOB Chunking in DB** | Medium | Using PL/SQL loops to chunk JSON is a bottleneck. Offload heavy JSON to Object Storage (S3) and only keep references in DB. |
| **Loose Component Interfaces**| Medium | `Playlist.js` blindly trusts that every `Act` component accepts standard props. Enforce TypeScript interfaces. |

## 32. Architectural Strengths
- **Decoupled Architecture**: Strictly separates the heavy monolithic authoring environment from the lightweight, highly-animated student runtime.
- **Data-Driven UI**: The entire student experience is dynamically generated by JSON payloads, meaning no app deployments are needed for new content.
- **Robust Gamification Engine**: The `Playlist` architecture gracefully handles dozens of distinct mini-games asynchronously.

## 33. Architectural Weaknesses
- **Tight JSON Coupling**: Any mutation in the JSON schema by the Admin immediately breaks the Student parser.
- **Database as JSON Store**: Storing massive game configurations as CLOBs directly in Oracle rather than a NoSQL/Document store or S3 limits horizontal scalability.

## 34. Target Architecture (FUTURE)
```text
        [Admin App]               [Student App]
             │                          │
             ▼                          ▼
       [API Gateway]              [CDN / S3 Media]
             │                          ▲
     ┌───────┴────────┐                 │ (Pre-Signed URLs)
     ▼                ▼                 │
[Core ORDS API]  [Content Service]──────┘
     │                │
[Oracle DB]      [MongoDB / Document Store for JSON]
```
*Recommendation*: Move the massive `ACTIVITY_DATA` JSON blobs out of Oracle CLOBs and into a Document Store or pure Object Storage (S3) to vastly improve query speed and remove PL/SQL chunking bottlenecks. Extract the `acts` components into an NPM package shared between Admin Preview and Student LMS.

## 35. Future Scalability
To scale to thousands of concurrent users:
- Implement Redis caching at the API Gateway level for `/activity/data` and `/activity/grammar-data` since curriculum structures rarely change.
- Move audio/image assets entirely to a CDN (Cloudflare) rather than serving alongside the app.
- Implement WebSocket/Server-Sent Events for real-time progress syncing rather than REST POSTs at the end of every playlist.

## 36. Master System Architecture
```text
ADMIN
 │
 ▼
ADMIN DASHBOARD (React)
 │
 ▼
ORDS APIs (PL/SQL)
 │
 ├──────────────► ORACLE DATABASE (LMS_STAFF, ACTIVITIES, APPROVALS)
 │
 ├──────────────► JSON CLOB STORAGE (ACTIVITY_DATA)
 │
 └──────────────► PROGRESS & ANALYTICS
                         ▲
                         │
STUDENT ──► NEXT.JS LMS APP
               │
               ▼
            HOME CAROUSEL (Framer Motion)
               │
               ▼
           PLAYLIST ENGINE (Playlist.js)
               │
               ▼
         GAMIFIED COMPONENTS (comps/acts/)
               │
               ▼
            ATTEMPT / SCORE / COMPLETE
```

## 37. Master Data Flow
`CONTENT CREATION (React Form)` -> `CONTENT STORAGE (Oracle CLOB)` -> `APPROVAL (Queue)` -> `CONTENT RETRIEVAL (Chunked PL/SQL)` -> `PERSONALIZATION (Next.js config)` -> `ACTIVITY DELIVERY (Playlist.js)` -> `STUDENT INTERACTION (Canvas/DOM)` -> `SCORING (Local State)` -> `PROGRESS SYNC (Axios POST)`.

## 38. Glossary
- **LMS**: Learning Management System.
- **Card**: A high-level curriculum module (e.g., "Grammar", "Spelling").
- **Activity / Exercise**: A specific, gamified task (e.g., "Balloon Pop").
- **Playlist**: The Next.js engine that strings activities together sequentially.
- **CLOB**: Character Large Object. How Oracle stores massive JSON data payloads.
- **ORDS**: Oracle REST Data Services. Middleware exposing PL/SQL as REST APIs.

## 39. Developer Onboarding
1. **Admin Setup**: Navigate to `lms dashboard/`, run `npm install`, `npm run start`. Default dev server is usually 3000.
2. **Student Setup**: Navigate to `lms system/`, run `npm install`, `npm run dev`. Ensure Node >= 18 for Next.js compat.
3. **Adding a Game**: 
   - Create `NewGameAct.js` in `comps/acts/`.
   - Update `Playlist.js` switch statement to map `type: 'NewGame'` to `<NewGameAct />`.
   - Create `NewGameSection.js` in Admin Dashboard's `Exercise-Management` to author the JSON.
4. **Debugging API**: Verify `localStorage` variables for `grade` and `language` in DevTools, as these heavily dictate what ORDS returns.

## 40. Change Impact Guide
| Change | Potentially Affected |
|---|---|
| Adding a field to a Game | Admin Section forms, Admin Preview, Student `Act` Renderer, Database JSON validation |
| Changing Auth Roles | Admin Routing, ORDS Permissions Logic |
| Modifying Playlist UI | Sidebar state, Activity unmounting, Score tracking |
| Modifying Grade strings | Entire student personalized API fetching |

## 41. Final Architectural Assessment
- **Major Strengths**: Data-driven UI, high modularity in gamification, strict separation of concerns between authoring and consumption.
- **Major Risks**: Deep JSON coupling between distinct repositories. Relational database used heavily as a Document store.
- **Architecture Maturity**: **Production**. The system relies on proven Oracle infrastructure and modern frontend toolchains, successfully serving complex dynamic state, but requires refactoring to reach "Mature Production" (e.g., extracting shared packages, shifting CLOBs to NoSQL/S3).
