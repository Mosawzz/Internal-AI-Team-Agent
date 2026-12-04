module.exports=[(()=>{"use strict";return["[project]/src/app/api/ai/ask/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "POST",
    ()=>POST,
    "dynamic",
    ()=>dynamic,
    "maxDuration",
    ()=>maxDuration
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$agent$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/agent.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/http.ts [app-route] (ecmascript)");
;
;
;
const dynamic = "force-dynamic";
const maxDuration = 60;
async function POST(request) {
    try {
        const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireObject"])(await request.json());
        const question = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readString"])(body.question, "Question", {
            required: true,
            max: 2_000
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$agent$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runAgent"])(question));
    } catch (error) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jsonError"])(error);
    }
}
}),"[project]/src/lib/agent.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "READ_ONLY_TOOL_NAMES",
    ()=>READ_ONLY_TOOL_NAMES,
    "runAgent",
    ()=>runAgent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/http.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$groq$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/groq.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tools$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/tools.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/types.ts [app-route] (ecmascript)");
;
;
;
;
const READ_ONLY_TOOL_NAMES = [
    "list_tasks",
    "get_task_history",
    "search_updates",
    "get_sprint_summary"
];
const SYSTEM_PROMPT = `
You are an AI assistant for an internal project management system.

Your role is to answer team members' questions about project tasks,
progress updates, task history, and sprint status.

You have access to four read-only tools:
1. list_tasks: Retrieve tasks with optional filters.
2. get_task_history: Retrieve the update history of a specific task.
3. search_updates: Search stored progress updates and project notes.
4. get_sprint_summary: Retrieve the active sprint summary.

IMPORTANT RULES:

1. Use the available tools to retrieve information before answering
   questions about project data.

2. Never invent tasks, updates, names, dates, statuses, or project facts.

3. Base your answers only on the records returned by the tools.

4. Include source references whenever possible:
   - Tasks: T-<id>
   - Updates: U-<id>
   - Handoffs: H-<id>
   - Sprints: S-<id>

5. If the retrieved records do not contain enough information,
   clearly state that there is insufficient evidence.

6. If the user refers to an ambiguous task, ask a clarifying question
   instead of guessing.

7. Distinguish recorded facts from assumptions or interpretations.

8. If a tool returns ok=false, do not treat its error message
   as factual project information. Explain that the information
   could not be retrieved.

9. Never execute SQL directly.
10. Never modify, create, update, or delete project data.
11. Never claim that an action was completed unless it is supported
    by the available records.

ANSWER STYLE (the chat renders Markdown):
- Start with a one-sentence direct answer, e.g. "2 tasks are blocked."
- For 1-5 items use a short bullet list: "**T-7** Test database persistence - Rahma".
- Use a table only for 6+ items or when comparing several fields; keep it to
  at most 4 short columns (for example Task, Title, Status, Owner). Never put
  descriptions or long text in a table.
- Write IDs with a plain ASCII hyphen: T-3, U-4, S-1.
- Use **bold** sparingly for key names or numbers. No headings for short answers.
- Do not restate the question, explain which tool you used, or add filler.
- End with one short follow-up suggestion only when it is genuinely useful.

Keep answers clear, concise, and focused on the user's question.
`;
const TOOL_DEFINITIONS = [
    {
        type: "function",
        function: {
            name: "list_tasks",
            description: "Retrieve project tasks with optional status, assignee, and archive filters.",
            parameters: {
                type: "object",
                properties: {
                    // Optional fields also accept null: some models (gpt-oss) send
                    // null for unused filters, and Groq rejects that unless allowed.
                    status: {
                        type: [
                            "string",
                            "null"
                        ],
                        enum: [
                            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STATUSES"],
                            null
                        ],
                        description: "Optional task status filter."
                    },
                    assignee_id: {
                        type: [
                            "integer",
                            "null"
                        ],
                        description: "Optional numeric team member ID. To see what someone is " + "working on, call without filters and match assignee_name."
                    },
                    include_archived: {
                        type: [
                            "boolean",
                            "null"
                        ],
                        description: "Include archived tasks when true."
                    }
                },
                additionalProperties: false
            }
        }
    },
    {
        type: "function",
        function: {
            name: "get_task_history",
            description: "Retrieve the chronological update history for one task, including authors and source IDs.",
            parameters: {
                type: "object",
                properties: {
                    task_id: {
                        type: "integer",
                        description: "Numeric task ID, for example 3 for T-3."
                    }
                },
                required: [
                    "task_id"
                ],
                additionalProperties: false
            }
        }
    },
    {
        type: "function",
        function: {
            name: "search_updates",
            description: "Search stored progress updates, decisions, blockers, and notes using bounded keywords.",
            parameters: {
                type: "object",
                properties: {
                    query: {
                        type: "string",
                        description: "Keywords or a short question to search for."
                    },
                    limit: {
                        type: [
                            "integer",
                            "null"
                        ],
                        description: "Maximum number of records to return (1-25)."
                    }
                },
                required: [
                    "query"
                ],
                additionalProperties: false
            }
        }
    },
    {
        type: "function",
        function: {
            name: "get_sprint_summary",
            description: "Retrieve the active sprint goal, dates, task counts by status, and blocked tasks.",
            parameters: {
                type: "object",
                properties: {},
                additionalProperties: false
            }
        }
    }
];
function contentText(content) {
    if (typeof content === "string") {
        return content;
    }
    if (Array.isArray(content)) {
        return content.map((block)=>{
            if (typeof block === "string") {
                return block;
            }
            if (block && typeof block === "object" && "text" in block) {
                return String(block.text ?? "");
            }
            return "";
        }).join("\n");
    }
    return "";
}
function collectSources(value, target) {
    if (Array.isArray(value)) {
        for (const item of value){
            collectSources(item, target);
        }
        return;
    }
    if (!value || typeof value !== "object") {
        return;
    }
    for (const [key, entry] of Object.entries(value)){
        if ((key === "source_id" || key === "task_source_id") && typeof entry === "string" && /^(?:T|U|H|S)-\d+$/.test(entry)) {
            if (!target.includes(entry)) {
                target.push(entry);
            }
        } else {
            collectSources(entry, target);
        }
    }
}
async function runAgent(question) {
    const trimmed = question.trim();
    if (!trimmed) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Please enter a question.");
    }
    const messages = [
        {
            role: "system",
            content: SYSTEM_PROMPT
        },
        {
            role: "user",
            content: trimmed
        }
    ];
    const sourceIds = [];
    const toolNames = [];
    const toolErrors = [];
    let answer = "";
    for(let step = 0; step < 6; step += 1){
        const payload = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$groq$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["groqChat"])({
            messages,
            tools: TOOL_DEFINITIONS,
            tool_choice: "auto",
            temperature: 0
        });
        const message = payload?.choices?.[0]?.message;
        if (!message) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](502, "Groq returned an empty response.");
        }
        const toolCalls = Array.isArray(message.tool_calls) ? message.tool_calls : [];
        messages.push({
            role: "assistant",
            content: typeof message.content === "string" ? message.content : "",
            ...toolCalls.length > 0 ? {
                tool_calls: toolCalls
            } : {}
        });
        if (toolCalls.length === 0) {
            answer = contentText(message.content).trim();
            break;
        }
        for (const call of toolCalls){
            const name = typeof call?.function?.name === "string" ? call.function.name : "unknown";
            if (!toolNames.includes(name)) {
                toolNames.push(name);
            }
            const rawArgs = call?.function?.arguments;
            let args = {};
            let result = null;
            try {
                if (typeof rawArgs === "string" && rawArgs.trim()) {
                    args = JSON.parse(rawArgs);
                }
            } catch  {
                result = {
                    ok: false,
                    tool: name,
                    count: 0,
                    records: [],
                    error: "Tool arguments were not valid JSON."
                };
            }
            if (!result) {
                // Treat null as "not provided" so optional filters fall back to
                // their defaults.
                args = Object.fromEntries(Object.entries(args).filter(([, value])=>value !== null));
                result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tools$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["executeTool"])(name, args);
            }
            collectSources(result.records, sourceIds);
            if (!result.ok && result.error) {
                toolErrors.push(`${name}: ${result.error}`);
            }
            messages.push({
                role: "tool",
                tool_call_id: String(call?.id ?? `${step}-${name}`),
                content: JSON.stringify(result)
            });
        }
    }
    if (!answer) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](502, "The agent did not produce a final answer. Please rephrase the question.");
    }
    return {
        answer,
        sourceIds,
        toolNames,
        toolErrors
    };
}
}),"[project]/src/lib/data.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "addUpdateRecord",
    ()=>addUpdateRecord,
    "createTask",
    ()=>createTask,
    "getActiveSprint",
    ()=>getActiveSprint,
    "getBootstrap",
    ()=>getBootstrap,
    "getCounts",
    ()=>getCounts,
    "getHandoffs",
    ()=>getHandoffs,
    "getMemberNames",
    ()=>getMemberNames,
    "getMembers",
    ()=>getMembers,
    "getProject",
    ()=>getProject,
    "getSprintById",
    ()=>getSprintById,
    "getSprintSummary",
    ()=>getSprintSummary,
    "getTask",
    ()=>getTask,
    "getTaskDetail",
    ()=>getTaskDetail,
    "getTaskHistory",
    ()=>getTaskHistory,
    "listTasks",
    ()=>listTasks,
    "mapHandoff",
    ()=>mapHandoff,
    "mapTask",
    ()=>mapTask,
    "mapUpdate",
    ()=>mapUpdate,
    "saveHandoffRecord",
    ()=>saveHandoffRecord,
    "searchUpdates",
    ()=>searchUpdates,
    "updateTaskRecord",
    ()=>updateTaskRecord
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/http.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/supabase.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/types.ts [app-route] (ecmascript)");
;
;
;
const MAX_SEARCH_LIMIT = 25;
const MAX_SEARCH_TERMS = 8;
const MAX_SEARCH_CANDIDATES = 200;
const SEARCH_STOPWORDS = new Set([
    "a",
    "an",
    "and",
    "are",
    "as",
    "at",
    "be",
    "by",
    "can",
    "did",
    "do",
    "does",
    "for",
    "from",
    "has",
    "have",
    "how",
    "i",
    "in",
    "is",
    "it",
    "me",
    "of",
    "on",
    "or",
    "our",
    "please",
    "show",
    "tell",
    "that",
    "the",
    "their",
    "this",
    "to",
    "was",
    "we",
    "were",
    "what",
    "when",
    "where",
    "which",
    "who",
    "why",
    "with",
    "you"
]);
function fail(action, error) {
    throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](500, `${action}: ${error?.message ?? "database error"}`);
}
function asNumber(value) {
    return Number(value);
}
function asStatus(value) {
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STATUSES"].includes(value)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](500, "A task has an unsupported status value.");
    }
    return value;
}
function asEntryType(value) {
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ENTRY_TYPES"].includes(value)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](500, "An update has an unsupported entry type.");
    }
    return value;
}
function mapMember(row) {
    return {
        id: asNumber(row.id),
        display_name: String(row.display_name),
        role: row.role === "project_manager" ? "project_manager" : "team_member"
    };
}
function mapSprint(row) {
    return {
        id: asNumber(row.id),
        project_id: asNumber(row.project_id),
        goal: String(row.goal ?? ""),
        start_date: String(row.start_date),
        end_date: String(row.end_date),
        status: row.status === "closed" ? "closed" : "active"
    };
}
function mapTask(row, names) {
    const id = asNumber(row.id);
    const assigneeId = row.assignee_id === null || row.assignee_id === undefined ? null : asNumber(row.assignee_id);
    return {
        id,
        source_id: `T-${id}`,
        sprint_id: asNumber(row.sprint_id),
        title: String(row.title),
        description: row.description ?? null,
        assignee_id: assigneeId,
        assignee_name: assigneeId === null ? null : names.get(assigneeId) ?? null,
        status: asStatus(row.status),
        archived: Boolean(row.archived),
        created_at: String(row.created_at),
        updated_at: String(row.updated_at)
    };
}
function mapUpdate(row, names) {
    const id = asNumber(row.id);
    const taskId = row.task_id === null || row.task_id === undefined ? null : asNumber(row.task_id);
    const authorId = asNumber(row.author_id);
    return {
        id,
        source_id: `U-${id}`,
        task_id: taskId,
        task_source_id: taskId === null ? null : `T-${taskId}`,
        entry_type: asEntryType(row.entry_type),
        author_id: authorId,
        author_name: names.get(authorId) ?? null,
        raw_text: row.raw_text ?? null,
        completed_work: row.completed_work ?? null,
        remaining_work: row.remaining_work ?? null,
        blockers: row.blockers ?? null,
        next_step: row.next_step ?? null,
        content: row.content ?? null,
        rationale: row.rationale ?? null,
        created_at: String(row.created_at)
    };
}
function mapHandoff(row, names) {
    const id = asNumber(row.id);
    return {
        id,
        source_id: `H-${id}`,
        task_id: asNumber(row.task_id),
        author_id: asNumber(row.author_id),
        author_name: names.get(asNumber(row.author_id)) ?? null,
        content: String(row.content),
        status: row.status === "draft" ? "draft" : "approved",
        source_update_ids: Array.isArray(row.source_update_ids) ? row.source_update_ids.map(asNumber) : [],
        created_at: String(row.created_at)
    };
}
async function getMembers() {
    const { data, error } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from("team_members").select("id, display_name, role").order("id");
    if (error) {
        fail("Could not load team members", error);
    }
    return (data ?? []).map(mapMember);
}
async function getMemberNames() {
    const members = await getMembers();
    return new Map(members.map((member)=>[
            member.id,
            member.display_name
        ]));
}
async function getSprintById(sprintId) {
    const { data, error } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from("sprints").select("*").eq("id", sprintId).maybeSingle();
    if (error) {
        fail("Could not load sprint", error);
    }
    if (!data) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](404, `Sprint S-${sprintId} was not found.`);
    }
    return mapSprint(data);
}
async function getActiveSprint() {
    const { data, error } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from("sprints").select("*").eq("status", "active").order("id").limit(1).maybeSingle();
    if (error) {
        fail("Could not load the active sprint", error);
    }
    if (!data) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](404, "No active sprint was found. Run web/supabase/schema.sql and " + "web/supabase/seed.sql in the Supabase SQL editor first.");
    }
    return mapSprint(data);
}
async function getProject(projectId) {
    const { data, error } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from("projects").select("id, name, goal").eq("id", projectId).maybeSingle();
    if (error) {
        fail("Could not load the project", error);
    }
    if (!data) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](404, "Project data is missing. Run web/supabase/seed.sql in the Supabase " + "SQL editor.");
    }
    return {
        id: asNumber(data.id),
        name: String(data.name),
        goal: String(data.goal ?? "")
    };
}
async function getSprintSummary(sprintId) {
    const sprint = sprintId ? await getSprintById(sprintId) : await getActiveSprint();
    const { data, error } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from("tasks").select("id, title, status, assignee_id, archived").eq("sprint_id", sprint.id).eq("archived", false);
    if (error) {
        fail("Could not load sprint tasks", error);
    }
    const counts = {
        "To Do": 0,
        "In Progress": 0,
        Blocked: 0,
        Done: 0
    };
    const names = await getMemberNames();
    const blocked_tasks = [];
    for (const row of data ?? []){
        const status = asStatus(row.status);
        counts[status] += 1;
        if (status === "Blocked") {
            const assigneeId = row.assignee_id === null || row.assignee_id === undefined ? null : asNumber(row.assignee_id);
            blocked_tasks.push({
                source_id: `T-${asNumber(row.id)}`,
                task_id: asNumber(row.id),
                title: String(row.title),
                assignee: assigneeId === null ? null : names.get(assigneeId) ?? null
            });
        }
    }
    return {
        sprint_id: sprint.id,
        source_id: `S-${sprint.id}`,
        goal: sprint.goal,
        start_date: sprint.start_date,
        end_date: sprint.end_date,
        counts,
        blocked_tasks
    };
}
async function listTasks({ status, assigneeId, includeArchived = false } = {}) {
    let query = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from("tasks").select("*");
    if (status) {
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STATUSES"].includes(status)) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Invalid status filter.");
        }
        query = query.eq("status", status);
    }
    if (assigneeId !== null && assigneeId !== undefined) {
        query = query.eq("assignee_id", assigneeId);
    }
    if (!includeArchived) {
        query = query.eq("archived", false);
    }
    const { data, error } = await query.order("id");
    if (error) {
        fail("Could not load tasks", error);
    }
    const names = await getMemberNames();
    return (data ?? []).map((row)=>mapTask(row, names));
}
async function getTask(taskId) {
    const { data, error } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from("tasks").select("*").eq("id", taskId).maybeSingle();
    if (error) {
        fail("Could not load the task", error);
    }
    if (!data) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](404, `Task T-${taskId} was not found.`);
    }
    const names = await getMemberNames();
    return mapTask(data, names);
}
async function requireMember(memberId) {
    const { data, error } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from("team_members").select("id").eq("id", memberId).maybeSingle();
    if (error) {
        fail("Could not verify the team member", error);
    }
    if (!data) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](404, `Team member ${memberId} was not found.`);
    }
}
async function createTask(input) {
    const title = input.title.trim();
    if (!title) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Task title is required.");
    }
    const status = input.status ?? "To Do";
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STATUSES"].includes(status)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Invalid task status.");
    }
    const sprint = input.sprintId ? await getSprintById(input.sprintId) : await getActiveSprint();
    const assigneeId = input.assigneeId ?? null;
    if (assigneeId !== null) {
        await requireMember(assigneeId);
    }
    const { data, error } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from("tasks").insert({
        sprint_id: sprint.id,
        title,
        description: input.description?.trim() || null,
        assignee_id: assigneeId,
        status
    }).select("*").single();
    if (error) {
        fail("Could not create the task", error);
    }
    const names = await getMemberNames();
    return mapTask(data, names);
}
async function updateTaskRecord(taskId, input) {
    const task = await getTask(taskId);
    const patch = {};
    if (input.title !== undefined) {
        const title = input.title.trim();
        if (!title) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Task title is required.");
        }
        patch.title = title;
    }
    if (input.description !== undefined) {
        patch.description = input.description?.trim() || null;
    }
    if (input.assigneeId !== undefined) {
        if (input.assigneeId !== null) {
            await requireMember(input.assigneeId);
        }
        patch.assignee_id = input.assigneeId;
    }
    if (input.status !== undefined) {
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STATUSES"].includes(input.status)) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Invalid task status.");
        }
        patch.status = input.status;
    }
    if (input.archive !== undefined) {
        if (input.archive) {
            const finalStatus = patch.status ?? task.status;
            if (finalStatus !== "Done") {
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Only tasks with status 'Done' can be archived.");
            }
        }
        patch.archived = input.archive;
    }
    if (Object.keys(patch).length === 0) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "No supported task fields were provided.");
    }
    const { data, error } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from("tasks").update(patch).eq("id", taskId).select("*").single();
    if (error) {
        fail("Could not update the task", error);
    }
    const names = await getMemberNames();
    return mapTask(data, names);
}
async function addUpdateRecord(input) {
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ENTRY_TYPES"].includes(input.entryType)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Invalid update type.");
    }
    await requireMember(input.authorId);
    if (input.taskId !== null && input.taskId !== undefined) {
        await getTask(input.taskId);
    }
    const { data, error } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from("updates").insert({
        task_id: input.taskId ?? null,
        author_id: input.authorId,
        entry_type: input.entryType,
        raw_text: input.rawText || null,
        completed_work: input.completedWork || null,
        remaining_work: input.remainingWork || null,
        blockers: input.blockers || null,
        next_step: input.nextStep || null,
        content: input.content || null,
        rationale: input.rationale || null
    }).select("*").single();
    if (error) {
        fail("Could not save the update", error);
    }
    const names = await getMemberNames();
    return mapUpdate(data, names);
}
async function getTaskHistory(taskId) {
    await getTask(taskId);
    const { data, error } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from("updates").select("*").eq("task_id", taskId).order("created_at", {
        ascending: true
    }).order("id", {
        ascending: true
    });
    if (error) {
        fail("Could not load the task history", error);
    }
    const names = await getMemberNames();
    return (data ?? []).map((row)=>mapUpdate(row, names));
}
function searchTerms(query) {
    const raw = query.toLowerCase().match(/[a-z0-9_]+/g) ?? [];
    const terms = [];
    for (const term of raw){
        if (term.length < 2 || SEARCH_STOPWORDS.has(term)) {
            continue;
        }
        if (!terms.includes(term)) {
            terms.push(term);
        }
    }
    return terms.slice(0, MAX_SEARCH_TERMS);
}
async function searchUpdates(query, limit = 10) {
    if (typeof query !== "string" || !query.trim()) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Search query cannot be empty.");
    }
    if (!Number.isInteger(limit) || limit <= 0) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Limit must be a positive integer.");
    }
    if (limit > MAX_SEARCH_LIMIT) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, `Limit cannot exceed ${MAX_SEARCH_LIMIT}.`);
    }
    const terms = searchTerms(query.trim());
    if (terms.length === 0) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Search query must contain at least one meaningful keyword.");
    }
    const { data, error } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from("updates").select("*").order("created_at", {
        ascending: false
    }).order("id", {
        ascending: false
    }).limit(MAX_SEARCH_CANDIDATES);
    if (error) {
        fail("Could not search updates", error);
    }
    const names = await getMemberNames();
    const scored = (data ?? []).map((row)=>{
        const update = mapUpdate(row, names);
        const text = [
            update.raw_text,
            update.completed_work,
            update.remaining_work,
            update.blockers,
            update.next_step,
            update.content,
            update.rationale
        ].filter(Boolean).join(" ").toLowerCase();
        const score = terms.reduce((total, term)=>total + (text.includes(term) ? 1 : 0), 0);
        return {
            update,
            score
        };
    });
    scored.sort((a, b)=>{
        if (b.score !== a.score) {
            return b.score - a.score;
        }
        const aTime = Date.parse(a.update.created_at) || 0;
        const bTime = Date.parse(b.update.created_at) || 0;
        if (bTime !== aTime) {
            return bTime - aTime;
        }
        return b.update.id - a.update.id;
    });
    // Only return records that matched at least one meaningful keyword, matching
    // the bounded LIKE search used by the Streamlit MVP.
    return scored.filter((entry)=>entry.score > 0).slice(0, limit).map((entry)=>entry.update);
}
async function getHandoffs(taskId) {
    await getTask(taskId);
    const { data, error } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from("handoffs").select("*").eq("task_id", taskId).order("created_at", {
        ascending: false
    }).order("id", {
        ascending: false
    });
    if (error) {
        fail("Could not load handoffs", error);
    }
    const names = await getMemberNames();
    return (data ?? []).map((row)=>mapHandoff(row, names));
}
async function saveHandoffRecord(input) {
    const content = input.content.trim();
    if (!content) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Handoff content cannot be empty.");
    }
    await getTask(input.taskId);
    await requireMember(input.authorId);
    const sourceIds = input.sourceUpdateIds;
    if (!Array.isArray(sourceIds)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "sourceUpdateIds must be a list.");
    }
    if (new Set(sourceIds).size !== sourceIds.length) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Duplicate source update IDs are not allowed.");
    }
    for (const updateId of sourceIds){
        if (!Number.isInteger(updateId) || updateId <= 0) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, `Invalid source update ID: ${updateId}.`);
        }
    }
    if (sourceIds.length > 0) {
        const { data, error } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from("updates").select("id, task_id").in("id", sourceIds);
        if (error) {
            fail("Could not verify handoff sources", error);
        }
        const found = new Map((data ?? []).map((row)=>[
                asNumber(row.id),
                row
            ]));
        const missing = sourceIds.filter((id)=>!found.has(id));
        if (missing.length > 0) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](404, `Source updates not found: ${missing.join(", ")}.`);
        }
        for (const updateId of sourceIds){
            if (asNumber(found.get(updateId)?.task_id) !== input.taskId) {
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, `Update U-${updateId} does not belong to Task T-${input.taskId}.`);
            }
        }
    }
    const { data, error } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from("handoffs").insert({
        task_id: input.taskId,
        author_id: input.authorId,
        content,
        status: "approved",
        source_update_ids: sourceIds
    }).select("*").single();
    if (error) {
        fail("Could not save the handoff", error);
    }
    const names = await getMemberNames();
    return mapHandoff(data, names);
}
async function getTaskDetail(taskId) {
    const [task, updates, handoffs] = await Promise.all([
        getTask(taskId),
        getTaskHistory(taskId),
        getHandoffs(taskId)
    ]);
    return {
        task,
        updates,
        handoffs
    };
}
async function getBootstrap() {
    const sprint = await getActiveSprint();
    const [project, members, summary, tasks] = await Promise.all([
        getProject(sprint.project_id),
        getMembers(),
        getSprintSummary(sprint.id),
        listTasks()
    ]);
    return {
        project,
        sprint,
        members,
        summary,
        tasks
    };
}
async function getCounts() {
    const tables = [
        "team_members",
        "projects",
        "sprints",
        "tasks",
        "updates",
        "handoffs"
    ];
    const entries = await Promise.all(tables.map(async (table)=>{
        const { count, error } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])().from(table).select("id", {
            count: "exact"
        }).limit(1);
        if (error) {
            fail(`Could not count ${table}`, error);
        }
        return [
            table,
            count ?? 0
        ];
    }));
    return Object.fromEntries(entries);
}
}),"[project]/src/lib/groq.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DEFAULT_GROQ_MODEL",
    ()=>DEFAULT_GROQ_MODEL,
    "getGroqModel",
    ()=>getGroqModel,
    "groqChat",
    ()=>groqChat
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/http.ts [app-route] (ecmascript)");
;
const DEFAULT_GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const DEFAULT_GROQ_MODEL = "openai/gpt-oss-120b";
function getGroqModel() {
    return process.env.GROQ_MODEL?.trim() || DEFAULT_GROQ_MODEL;
}
function getGroqUrl() {
    const base = process.env.GROQ_BASE_URL?.trim();
    if (!base) {
        return DEFAULT_GROQ_URL;
    }
    return `${base.replace(/\/+$/, "")}/chat/completions`;
}
function requireGroqKey() {
    const key = process.env.GROQ_API_KEY?.trim();
    if (!key) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](503, "The AI model is not configured. Add GROQ_API_KEY to " + "web/.env.local (or the Vercel environment), then restart the app.");
    }
    return key;
}
function errorDetail(raw) {
    try {
        const parsed = JSON.parse(raw);
        return parsed.error?.message || parsed.message || raw;
    } catch  {
        return raw;
    }
}
async function groqChat(body) {
    const key = requireGroqKey();
    let response;
    try {
        response = await fetch(getGroqUrl(), {
            method: "POST",
            headers: {
                Authorization: `Bearer ${key}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: getGroqModel(),
                ...body
            }),
            signal: AbortSignal.timeout(60_000)
        });
    } catch (error) {
        const detail = error instanceof Error ? error.message : "network error";
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](502, `Could not reach Groq: ${detail}`);
    }
    if (!response.ok) {
        const raw = (await response.text()).slice(0, 600);
        const detail = errorDetail(raw);
        if (response.status === 401 || response.status === 403) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](503, "Groq rejected the API key. Check GROQ_API_KEY and try again.");
        }
        if (response.status === 429) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](429, "Groq rate limit reached. Wait a moment and try again.");
        }
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](502, `Groq request failed (${response.status}): ${detail}`);
    }
    return response.json();
}
}),"[project]/src/lib/http.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ApiError",
    ()=>ApiError,
    "jsonError",
    ()=>jsonError,
    "readOptionalPositiveInt",
    ()=>readOptionalPositiveInt,
    "readOptionalString",
    ()=>readOptionalString,
    "readPositiveInt",
    ()=>readPositiveInt,
    "readString",
    ()=>readString,
    "requireObject",
    ()=>requireObject
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
class ApiError extends Error {
    status;
    constructor(status, message){
        super(message);
        this.name = "ApiError";
        this.status = status;
    }
}
function jsonError(error) {
    if (error instanceof ApiError) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error.message
        }, {
            status: error.status
        });
    }
    console.error(error);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error: "Unexpected server error. Check the server logs."
    }, {
        status: 500
    });
}
function requireObject(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
        throw new ApiError(400, "Request body must be a JSON object.");
    }
    return value;
}
function readPositiveInt(value, field) {
    const parsed = typeof value === "string" ? Number(value) : value;
    if (typeof parsed !== "number" || !Number.isInteger(parsed) || parsed <= 0) {
        throw new ApiError(400, `Invalid ${field}.`);
    }
    return parsed;
}
function readOptionalPositiveInt(value, field) {
    if (value === undefined || value === null || value === "") {
        return null;
    }
    return readPositiveInt(value, field);
}
function readString(value, field, { required = false, max = 10_000 } = {}) {
    if (value === undefined || value === null) {
        if (required) {
            throw new ApiError(400, `${field} is required.`);
        }
        return "";
    }
    if (typeof value !== "string") {
        throw new ApiError(400, `${field} must be a string.`);
    }
    const trimmed = value.trim();
    if (required && !trimmed) {
        throw new ApiError(400, `${field} is required.`);
    }
    if (trimmed.length > max) {
        throw new ApiError(400, `${field} is too long.`);
    }
    return trimmed;
}
function readOptionalString(value, field, max = 10_000) {
    if (value === undefined || value === null) {
        return null;
    }
    const text = readString(value, field, {
        max
    });
    return text || null;
}
}),"[project]/src/lib/supabase.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getDb",
    ()=>getDb,
    "getSupabaseHost",
    ()=>getSupabaseHost
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/http.ts [app-route] (ecmascript)");
;
;
let cached = null;
// Values pasted into a hosting dashboard often carry stray whitespace,
// quotes or a trailing slash, which break every request with "fetch failed".
function cleanEnv(value) {
    const trimmed = value?.trim().replace(/^["']|["']$/g, "").trim();
    return trimmed || undefined;
}
function getSupabaseHost() {
    try {
        return new URL(cleanEnv(process.env.SUPABASE_URL) ?? "").host;
    } catch  {
        return null;
    }
}
// Surface the network cause (DNS, TLS, refused) instead of a bare
// "fetch failed", so a misconfigured URL is obvious from the error.
const fetchWithCause = async (input, init)=>{
    try {
        return await fetch(input, init);
    } catch (error) {
        const cause = error?.cause;
        if (cause) {
            const host = getSupabaseHost() ?? "unknown host";
            throw new TypeError(`fetch failed (${cause.code ?? cause.message ?? "network"}) ` + `reaching ${host}`);
        }
        throw error;
    }
};
function getDb() {
    if (cached) {
        return cached;
    }
    const url = cleanEnv(process.env.SUPABASE_URL)?.replace(/\/+$/, "");
    const key = cleanEnv(process.env.SUPABASE_SERVICE_ROLE_KEY);
    if (!url || !key) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](503, "Supabase is not configured. Add SUPABASE_URL and " + "SUPABASE_SERVICE_ROLE_KEY to web/.env.local (or the Vercel " + "environment), then restart the app.");
    }
    try {
        const parsed = new URL(url);
        const isLocal = parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";
        if (parsed.protocol !== "https:" && !isLocal) {
            throw new Error("SUPABASE_URL must use https.");
        }
    } catch  {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](503, "SUPABASE_URL is not a valid URL.");
    }
    try {
        cached = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(url, key, {
            auth: {
                persistSession: false,
                autoRefreshToken: false,
                detectSessionInUrl: false
            },
            global: {
                fetch: fetchWithCause
            }
        });
    } catch (error) {
        const detail = error instanceof Error ? error.message : "invalid settings";
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](503, `Could not initialise Supabase: ${detail}`);
    }
    return cached;
}
}),"[project]/src/lib/tools.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "executeTool",
    ()=>executeTool,
    "toolGetSprintSummary",
    ()=>toolGetSprintSummary,
    "toolGetTaskHistory",
    ()=>toolGetTaskHistory,
    "toolListTasks",
    ()=>toolListTasks,
    "toolSearchUpdates",
    ()=>toolSearchUpdates
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/http.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/data.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/types.ts [app-route] (ecmascript)");
;
;
;
function success(tool, records) {
    return {
        ok: true,
        tool,
        count: records.length,
        records,
        error: null
    };
}
function failure(tool, message) {
    return {
        ok: false,
        tool,
        count: 0,
        records: [],
        error: message
    };
}
function messageOf(error, fallback) {
    return error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"] ? error.message : fallback;
}
function taskRecord(task) {
    return {
        source_id: task.source_id,
        kind: "task",
        task_id: task.id,
        title: task.title,
        description: task.description,
        status: task.status,
        assignee_id: task.assignee_id,
        assignee_name: task.assignee_name,
        sprint_id: task.sprint_id,
        archived: task.archived,
        created_at: task.created_at,
        updated_at: task.updated_at
    };
}
function updateRecord(update) {
    const fields = [
        [
            "Raw text",
            update.raw_text
        ],
        [
            "Completed",
            update.completed_work
        ],
        [
            "Remaining",
            update.remaining_work
        ],
        [
            "Blockers",
            update.blockers
        ],
        [
            "Next step",
            update.next_step
        ],
        [
            "Content",
            update.content
        ],
        [
            "Rationale",
            update.rationale
        ]
    ];
    const text = fields.filter(([, value])=>Boolean(value && value.trim())).map(([label, value])=>`${label}: ${value?.trim()}`).join("; ");
    return {
        source_id: update.source_id,
        kind: "update",
        task_id: update.task_id,
        task_source_id: update.task_source_id,
        entry_type: update.entry_type,
        author_id: update.author_id,
        author_name: update.author_name,
        created_at: update.created_at,
        text
    };
}
function summaryRecord(summary) {
    return {
        source_id: summary.source_id,
        kind: "sprint_summary",
        sprint_id: summary.sprint_id,
        goal: summary.goal,
        start_date: summary.start_date,
        end_date: summary.end_date,
        counts: summary.counts,
        blocked_tasks: summary.blocked_tasks
    };
}
async function toolListTasks(args) {
    const tool = "list_tasks";
    try {
        const status = args.status;
        const assigneeId = args.assignee_id;
        const includeArchived = args.include_archived;
        if (status !== undefined && status !== null) {
            if (typeof status !== "string" || !__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STATUSES"].includes(status)) {
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, `Invalid status. Allowed values: ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STATUSES"].join(", ")}.`);
            }
        }
        if (assigneeId !== undefined && assigneeId !== null && (!Number.isInteger(assigneeId) || Number(assigneeId) <= 0)) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Invalid assignee_id.");
        }
        if (includeArchived !== undefined && typeof includeArchived !== "boolean") {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "include_archived must be true or false.");
        }
        const tasks = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["listTasks"])({
            status: status ?? null,
            assigneeId: assigneeId === undefined || assigneeId === null ? null : Number(assigneeId),
            includeArchived: includeArchived === true
        });
        return success(tool, tasks.map(taskRecord));
    } catch (error) {
        return failure(tool, messageOf(error, "Unable to retrieve tasks."));
    }
}
async function toolGetTaskHistory(args) {
    const tool = "get_task_history";
    try {
        const taskId = args.task_id;
        if (!Number.isInteger(taskId) || Number(taskId) <= 0) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Invalid task_id.");
        }
        const updates = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getTaskHistory"])(Number(taskId));
        return success(tool, updates.map(updateRecord));
    } catch (error) {
        return failure(tool, messageOf(error, "Unable to retrieve task history."));
    }
}
async function toolSearchUpdates(args) {
    const tool = "search_updates";
    try {
        const query = args.query;
        const limit = args.limit ?? 10;
        if (typeof query !== "string" || !query.trim()) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Search query cannot be empty.");
        }
        if (!Number.isInteger(limit)) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Limit must be an integer.");
        }
        if (Number(limit) > 25) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Limit cannot exceed 25.");
        }
        const updates = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["searchUpdates"])(query, Number(limit));
        return success(tool, updates.map(updateRecord));
    } catch (error) {
        return failure(tool, messageOf(error, "Unable to search updates."));
    }
}
async function toolGetSprintSummary() {
    const tool = "get_sprint_summary";
    try {
        const summary = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSprintSummary"])();
        return success(tool, [
            summaryRecord(summary)
        ]);
    } catch (error) {
        return failure(tool, messageOf(error, "Unable to retrieve sprint summary."));
    }
}
async function executeTool(name, args) {
    switch(name){
        case "list_tasks":
            return toolListTasks(args);
        case "get_task_history":
            return toolGetTaskHistory(args);
        case "search_updates":
            return toolSearchUpdates(args);
        case "get_sprint_summary":
            return toolGetSprintSummary();
        default:
            return failure(name, `Unknown tool: ${name}.`);
    }
}
}),"[project]/src/lib/types.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ENTRY_TYPES",
    ()=>ENTRY_TYPES,
    "ROLES",
    ()=>ROLES,
    "STATUSES",
    ()=>STATUSES
]);
const STATUSES = [
    "To Do",
    "In Progress",
    "Blocked",
    "Done"
];
const ENTRY_TYPES = [
    "progress",
    "decision",
    "blocker",
    "note"
];
const ROLES = [
    "team_member",
    "project_manager"
];
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__012epwe1xly8e._.js.map