# Internal AI Team Agent

An internal project-management assistant for tracking sprint work, assigning tasks, recording team updates, answering questions grounded in project records, and preparing traceable handoffs.

The repository contains two application implementations within the same project and main branch:

- **Local Python Application:** Built with Streamlit, SQLAlchemy, SQLite, LangChain, Groq, and Pydantic.
- **Hosted Web Application:** Built with Next.js, Supabase Postgres, and Groq, and deployed on Vercel.

Both applications provide project-management capabilities through separate interfaces and application implementations.

The current system supports:

- Viewing sprint goals, date ranges, task counts, and blocked tasks.
- Creating, editing, filtering, assigning, and archiving tasks.
- Recording typed task updates and reviewing task update history.
- Extracting structured progress information from free-text descriptions using an LLM.
- Generating, reviewing, editing, and saving traceable handoff drafts.
- Asking questions about project records through AI-powered agents.

The two applications share the same overall project purpose but have separate application configurations and database integrations.

## 2. Architecture and Technology Stack

### 2.1 Stack at a glance

| Area | Technology | Role in this project |
|---|---|---|
| Language | Python | Application logic, data models, AI workflows, and tests. |
| Local Python user interface | Streamlit | Browser-based project overview and task/update screens. |
| Hosted web application frontend | Next.js | Frontend framework for the hosted web application. |
| Hosted web application deployment | Vercel | Hosting and deployment platform for the public web application. |
| Hosted web application database | Supabase Postgres | Managed PostgreSQL database for the hosted web application. |
| Hosted web application AI provider | Groq | AI provider used by the hosted web application. |
| Data access / ORM | SQLAlchemy 2.x | Defines relational models, creates database sessions, and performs queries and writes. |
| Default database | SQLite | Local persistent storage for project, sprint, user, task, update, and handoff records. |
| Configuration | `python-dotenv` | Loads values from `.env`, including the database URL and Groq settings. |
| Data validation / schemas | Pydantic 2.x | Defines structured AI outputs and handoff-draft data. |
| LLM provider integration | `langchain-groq` / `ChatGroq` | Connects application workflows to a configured Groq-hosted model. |
| Agent orchestration | LangChain (`langchain.agents`, `langchain.tools`) | Builds a tool-using project agent with four read-only tools. |
| LLM output parsing | `langchain_core` | Supplies `OutputParserException`, used when structured progress output cannot be parsed. |
| Automated testing | pytest | Tests services, AI extraction, handoff behavior, agent setup, and tool wrappers. |
| Test isolation | In-memory SQLite, SQLAlchemy `StaticPool`, pytest monkeypatching | Gives service tests an isolated database and replaces external model calls with mocks. |

### 2.2 Component-by-component breakdown

#### A. Streamlit user interface

**Files:** `app/main.py`, `app/ui/overview.py`, `app/ui/tasks_updates.py`

- **Streamlit** builds the local application interface and handles navigation, forms, filters, status metrics, task details, and feedback messages.
- `app/main.py` sets the page title, icon, and wide layout; initializes the database tables; and exposes two navigation pages:
  - `Project Overview`
  - `Tasks & Updates`
- `app/ui/overview.py` calls the sprint-summary service and displays the sprint goal, period, task counts by status, and blocked tasks.
- `app/ui/tasks_updates.py` is the main operational screen. It uses Streamlit forms and controls to create and edit tasks, filter the task list, inspect task history, submit AI progress text, review extracted fields, and work with handoff drafts.
- The UI calls service and AI modules rather than embedding SQL queries directly in the UI code.

#### B. Application services layer

**Files:** `app/services/`

The service modules hold the application's task and project-management operations. They use **SQLAlchemy sessions** to read and write the database and use the project's custom exceptions for invalid or missing records.

| Module | Responsibility | Main technology / approach |
|---|---|---|
| `tasks_service.py` | Create, update, retrieve, filter, and archive tasks. | SQLAlchemy ORM queries and writes; validates task titles, IDs, and statuses. |
| `updates_service.py` | Add updates, retrieve chronological task history, and search update text. | SQLAlchemy ORM; keyword search uses SQL `LIKE` conditions across stored update fields. |
| `users_service.py` | List users and retrieve a user by ID. | SQLAlchemy ORM and input validation. |
| `sprint_service.py` | Find a requested or active sprint and calculate its task counts and blocked-task list. | SQLAlchemy ORM; returns a `SprintSummary` dataclass. |
| `handoff_service.py` | Save and retrieve handoffs. | SQLAlchemy ORM; validates task/user/source relationships and stores source update IDs. |

The task statuses enforced by the models and services are `To Do`, `In Progress`, `Blocked`, and `Done`. Archiving is restricted to tasks whose status is `Done`.

Update entry types are `progress`, `decision`, `blocker`, and `note`.

#### C. Database and persistence layer

**Files:** `app/db/database.py`, `app/db/models.py`, `app/db/seed.py`

- **SQLAlchemy** provides the ORM, engine, session factory, declarative model definitions, relationships, and table creation.
- **SQLite** is the configured default database for the local Python application.
- The default URL in the code is `sqlite:///./internal_team_agent.db`.
- SQLite connections are configured with `check_same_thread=False`, and a SQLAlchemy connection event enables SQLite foreign-key enforcement.
- `init_db()` creates tables from the SQLAlchemy metadata. It is called when the Streamlit application starts.
- `seed.py` inserts sample users, a project, a sprint, tasks, and updates. It checks whether a project already exists and skips seeding if it finds one.

The ORM defines these entities:

| Model | Purpose |
|---|---|
| `User` | Team members and project managers. |
| `Project` | Project name and goal; owns sprints. |
| `Sprint` | Project sprint, goal, dates, and active/closed status. |
| `Task` | Sprint task, description, assignee, status, and archive flag. |
| `Update` | Progress, decision, blocker, or note recorded by an author; may be linked to a task. |
| `Handoff` | Saved handoff content, author, task, approval status, and source update IDs. |

The models use foreign keys, relationships, and database check constraints for supported roles, sprint statuses, task statuses, update types, and handoff statuses.

#### D. AI-assisted progress extraction

**File:** `app/ai/progress.py`

- **`ChatGroq` from `langchain-groq`** sends the progress-extraction request to the configured Groq model.
- **Pydantic** defines `ProgressUpdateDraft`, the structured output schema:
  - `completed_work: list[str]`
  - `remaining_work: list[str]`
  - `blockers: list[str]`
  - `next_step: str | None`
- LangChain's structured-output interface (`with_structured_output`) asks the model to return data matching this schema.
- The prompt instructs the model to extract only information explicitly stated by the user and to leave unsupported fields empty or null.
- The function retries once when output parsing or validation fails. Model initialization/request failures and extraction/validation failures are translated into project-specific exceptions.

The Streamlit task screen stores the extracted draft in `st.session_state` so the user can review and edit it before saving. The final persistence path uses the update service; the AI extraction function itself produces a draft rather than writing directly to the database.

#### E. Handoff drafting

**File:** `app/ai/handoff.py`

This workflow is deliberately based on recorded application data rather than a generated summary from an LLM.

- **Pydantic** defines the `HandoffDraft` schema.
- The module retrieves the task through `tasks_service.py` and its history through `updates_service.py`.
- It collects completed work, remaining work, blockers, next steps, and decisions from stored update fields.
- It removes duplicate facts while preserving order and excludes placeholder values such as `N/A` and `Unknown`.
- It includes traceability identifiers in the form `T-<task_id>` and `U-<update_id>`.
- `render_handoff_draft()` turns the structured draft into editable text.
- The UI allows review/editing before `handoff_service.py` saves the approved content and its source update IDs.

Generating a draft is read-only: it does not change task status or assignment. The draft is not persisted until the save/approval action is taken.

#### F. Tool-based project agent

**Files:** `app/agent/agent.py`, `app/agent/prompts.py`, `app/agent/tools.py`

This is a separate agent implementation in the local Python application codebase.

- **LangChain** provides `create_agent` and the `@tool` decorator.
- **`ChatGroq`** supplies the language model configured by `GROQ_MODEL` and `GROQ_API_KEY`.
- The agent is initialized with `temperature=0` and four tools:
  1. `list_tasks` — lists tasks with optional status, assignee, and archived-task filters.
  2. `get_task_history` — retrieves updates for a task.
  3. `search_updates` — searches stored update fields by keyword; the tool limits results to a maximum of 25.
  4. `get_sprint_summary` — retrieves the active sprint summary and blocked tasks.
- `app/agent/tools.py` adapts service-layer records into structured tool results with `ok`, `tool`, `count`, `records`, and `error` fields.
- `app/agent/prompts.py` instructs the agent to retrieve project data through its tools, avoid inventing facts, cite task/update IDs where possible, and never modify project data or execute SQL directly.
- `ask_agent()` invokes the agent and returns its last non-empty AI message.

**Current boundary:** These Python agent tools are read-only. The agent implementation exists and is tested, but the current Streamlit navigation does not expose a chat page for it. The hosted web application provides a separate Ask the Agent interface.

#### G. Error handling and validation

**File:** `app/errors.py`

The application defines custom exception classes for:

- `ValidationError`
- `NotFoundError`
- `ModelUnavailableError`
- `ExtractionError`

These are used by services and AI modules to distinguish invalid input, missing records, model availability problems, and structured-output extraction failures.

#### H. Tests

**Files:** `tests/`

- **pytest** is the test runner.
- `tests/conftest.py` creates an isolated in-memory SQLite database using SQLAlchemy and `StaticPool`, creates the schema, inserts test records, and monkeypatches service session factories to use the test database.
- Agent and progress-extraction tests mock the model/agent components; they do not need to make real Groq requests.
- The suite covers service reads/writes, validation, task archiving rules, AI extraction and retry behavior, handoff generation and traceability, agent initialization, and tool result formats.

### 2.3 Local Application and Hosted Web Application

Both applications are part of the same repository and are maintained in the `main` branch. They are separate application implementations, not separate Git branches.

| Application | Interface and capabilities | Technology stack |
|---|---|---|
| Local Python Application | Project Overview, Tasks & Updates, AI progress extraction, and handoff workflow. | Python, Streamlit, SQLAlchemy, SQLite, Pydantic, LangChain, Groq |
| Hosted Web Application | Overview, Tasks & Updates, and Ask the Agent. | Next.js, Vercel, Supabase Postgres, Groq |

**Hosted Web Application:** [https://internal-ai-team-agent.vercel.app/](https://internal-ai-team-agent.vercel.app/)

#### Application Architecture

**Local Python Application**

- Runs locally using Streamlit.
- Uses SQLAlchemy for database operations.
- Uses SQLite as its default database.
- Uses Groq through LangChain for AI-powered progress extraction and agent workflows.
- Provides task management, update history, and handoff generation.

**Hosted Web Application**

- Uses Next.js for the frontend.
- Is deployed on Vercel.
- Uses Supabase Postgres for persistent data storage.
- Uses Groq for AI-powered functionality.
- Provides a dedicated Ask the Agent interface.

Although both applications support related workflows, they have separate interfaces and backend implementations.

### 2.4 Data and Request Flow

A typical AI-assisted progress update in the local Python application follows this path:

1. A team member selects a task in the Streamlit **Tasks & Updates** screen.
2. The user enters a free-text progress description.
3. `app/ai/progress.py` sends the text to the configured Groq model through `ChatGroq`.
4. The model response is parsed into the Pydantic `ProgressUpdateDraft` schema.
5. The UI displays the extracted fields for review and editing.
6. The reviewed update is saved through the update service and SQLAlchemy to SQLite.

A handoff follows a different path:

1. The user selects a task and requests a handoff draft.
2. `app/ai/handoff.py` reads the task and its stored update history.
3. The module creates a structured draft and source references.
4. The UI presents editable handoff text for review.
5. On approval/save, the handoff service persists the content and source update IDs.

## 3. Project Structure

The following tree highlights the main application modules, tests, and configuration files. Generated Python cache files and Git internals are omitted.

```text
Internal-AI-Team-Agent-main/
├── app/
│   ├── agent/
│   │   ├── agent.py          # LangChain agent and Groq model setup
│   │   ├── prompts.py        # Agent system instructions
│   │   └── tools.py          # Read-only tools wrapping application services
│   ├── ai/
│   │   ├── handoff.py        # Handoff draft construction and rendering
│   │   └── progress.py       # Groq-based structured progress extraction
│   ├── db/
│   │   ├── database.py       # Engine, sessions, SQLite setup, table creation
│   │   ├── models.py         # SQLAlchemy ORM entities and relationships
│   │   └── seed.py           # Sample project/team/task/update data
│   ├── services/
│   │   ├── handoff_service.py
│   │   ├── sprint_service.py
│   │   ├── tasks_service.py
│   │   ├── updates_service.py
│   │   └── users_service.py
│   ├── ui/
│   │   ├── overview.py       # Project Overview screen
│   │   └── tasks_updates.py  # Tasks, updates, AI extraction, and handoffs UI
│   ├── errors.py             # Application-specific exceptions
│   └── main.py               # Streamlit entry point and page navigation
├── docs/
│   ├── acceptance_checklist.md
│   ├── decision_log.md
│   ├── eval_questions.md
│   ├── interface_contracts.md
│   └── SRS.md
├── tests/
│   ├── conftest.py
│   ├── test_agent.py
│   ├── test_handoff.py
│   ├── test_integration.py
│   ├── test_progress.py
│   ├── test_service_writes.py
│   ├── test_services.py
│   └── test_tools.py
├── .gitignore
├── requirements.txt
└── README.md
```

## 4. Installation and Setup

### 4.1 Prerequisites

- Python **3.10 or later** is required by the source syntax (for example, built-in generic types and `X | None` annotations).
- `pip`
- A Groq API key and a model identifier for the local AI progress-extraction and agent workflows.

### 4.2 Create and Activate a Virtual Environment

From the repository root:

**Windows PowerShell**

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

**macOS / Linux**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 4.3 Install Dependencies

```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

The `requirements.txt` file declares:

```text
sqlalchemy>=2.0,<3.0
streamlit>=1.40
pydantic>=2.0,<3.0
python-dotenv>=1.0
pytest>=8.0
langchain>=0.3
langchain-groq>=0.2
```

### 4.4 Configure Environment Variables

The local application loads `.env` through `python-dotenv`. Create a file named `.env` in the repository root:

```dotenv
DATABASE_URL=sqlite:///./internal_team_agent.db
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=your_groq_model_identifier
```

| Variable | Purpose | Required? |
|---|---|---|
| `DATABASE_URL` | SQLAlchemy database connection URL. The code defaults to the local SQLite URL shown above if it is absent. | Optional when using the default SQLite database. |
| `GROQ_API_KEY` | Credential passed to `ChatGroq`. | Required for Groq-backed local AI workflows. |
| `GROQ_MODEL` | Model identifier passed to `ChatGroq`. | Required for Groq-backed local AI workflows. |

**Security:** Never commit `.env` or expose API keys in source control. Keep credentials in environment variables and rotate any key that may have been exposed.

Use the variable names shown above when configuring the local application.

### 4.5 Initialize and Seed the Database

The Streamlit entry point calls `init_db()` automatically when the application starts. The seed script, however, expects the database tables to exist before it queries for an existing project. For a fresh local database, initialize the schema first:

```bash
python -c "from app.db.database import init_db; init_db()"
```

Then insert the sample records:

```bash
python -m app.db.seed
```

The seed script skips insertion if it finds an existing project. It does not reset or overwrite an existing database.

## 5. Run and Use the Application

### 5.1 Open the Hosted Web Application

The public web application is available at:

[https://internal-ai-team-agent.vercel.app/](https://internal-ai-team-agent.vercel.app/)

The hosted application provides:

- **Overview:** Displays project and sprint information.
- **Tasks & Updates:** Supports project task management and progress tracking.
- **Ask the Agent:** Provides an AI-powered interface for interacting with project information.

The hosted application is part of the same project repository but is deployed separately through Vercel.

### 5.2 Start the Local Streamlit Application

From the repository root, with the Python virtual environment activated:

```bash
python -m streamlit run app/main.py
```

Streamlit prints the local application URL in the terminal and opens the application in a browser when possible.

### 5.3 Agent Module Usage

The repository defines `ask_agent(question)` in `app/agent/agent.py`. It creates a Groq-backed LangChain agent and invokes its four read-only project-data tools. It requires valid `GROQ_API_KEY` and `GROQ_MODEL` values.

The Streamlit application exposes only Project Overview and Tasks & Updates; the Python agent is not connected to a Streamlit chat interface. The hosted web application provides a separate Ask the Agent interface. The Python application does not define a command-line interface or HTTP API endpoint for the agent.

## 6. Testing

Run the test suite from the repository root:

```bash
pytest
```

For verbose test names:

```bash
pytest -v
```

The tests cover:

- User, task, update, sprint-summary, and handoff service behavior.
- Input validation and not-found cases.
- Task status updates and the rule that only `Done` tasks can be archived.
- Preservation of update history when a task is archived.
- Structured progress extraction, missing fields, parser retry, invalid output, and model failures.
- Handoff draft generation, read-only behavior, approval persistence, and source-update traceability.
- Agent configuration, final-answer extraction, and validation of empty questions.
- Tool success/error response structure and tool-level input limits.

The test fixture uses an in-memory SQLite database. AI and agent tests use mocks, so the test suite is designed not to require live Groq inference.