module.exports=[(()=>{"use strict";return["[project]/src/app/api/tasks/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/data.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/http.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/types.ts [app-route] (ecmascript)");
;
;
;
;
const dynamic = "force-dynamic";
async function GET(request) {
    try {
        const url = new URL(request.url);
        const status = url.searchParams.get("status");
        const assignee = url.searchParams.get("assignee");
        const includeArchived = url.searchParams.get("includeArchived") === "true";
        if (status && !__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STATUSES"].includes(status)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Invalid status filter."
            }, {
                status: 400
            });
        }
        const tasks = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["listTasks"])({
            status: status ? status : null,
            assigneeId: assignee ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readPositiveInt"])(assignee, "assignee filter") : null,
            includeArchived
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            tasks
        });
    } catch (error) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jsonError"])(error);
    }
}
async function POST(request) {
    try {
        const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireObject"])(await request.json());
        const status = body.status;
        if (status !== undefined && (typeof status !== "string" || !__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$types$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STATUSES"].includes(status))) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Invalid task status."
            }, {
                status: 400
            });
        }
        const task = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$data$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createTask"])({
            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readString"])(body.title, "Task title", {
                required: true,
                max: 200
            }),
            description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readOptionalString"])(body.description, "Description", 5_000),
            assigneeId: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readOptionalPositiveInt"])(body.assigneeId, "assigneeId"),
            status: status ?? "To Do",
            sprintId: body.sprintId === undefined ? undefined : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readPositiveInt"])(body.sprintId, "sprintId")
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            task
        }, {
            status: 201
        });
    } catch (error) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jsonError"])(error);
    }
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

//# sourceMappingURL=%5Broot-of-the-server%5D__1pxbkuttoz440._.js.map