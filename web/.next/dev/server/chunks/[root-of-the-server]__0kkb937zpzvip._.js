module.exports=[(()=>{"use strict";return["[project]/src/app/api/ai/extract/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "POST",
    ()=>POST,
    "dynamic",
    ()=>dynamic,
    "maxDuration",
    ()=>maxDuration
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/http.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$progress$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/progress.ts [app-route] (ecmascript)");
;
;
;
const dynamic = "force-dynamic";
const maxDuration = 60;
async function POST(request) {
    try {
        const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireObject"])(await request.json());
        const draft = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$progress$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractProgressDraft"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readPositiveInt"])(body.taskId, "taskId"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readString"])(body.text, "Progress text", {
            required: true,
            max: 20_000
        }));
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            draft
        });
    } catch (error) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jsonError"])(error);
    }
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
const DEFAULT_GROQ_MODEL = "llama-3.3-70b-versatile";
function getGroqModel() {
    return process.env.GROQ_MODEL || DEFAULT_GROQ_MODEL;
}
function getGroqUrl() {
    const base = process.env.GROQ_BASE_URL?.trim();
    if (!base) {
        return DEFAULT_GROQ_URL;
    }
    return `${base.replace(/\/+$/, "")}/chat/completions`;
}
function requireGroqKey() {
    const key = process.env.GROQ_API_KEY;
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
}),"[project]/src/lib/progress.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "extractProgressDraft",
    ()=>extractProgressDraft
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/http.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$groq$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/groq.ts [app-route] (ecmascript)");
;
;
const EXTRACTION_PROMPT = `
You are a progress update extraction assistant
for an internal team project management system.

Your task is to extract structured progress information
from the user's natural language progress update.

Extract exactly these four fields:

1. completed_work:
   A list of tasks or activities the user explicitly
   states they have completed.

2. remaining_work:
   A list of tasks or activities the user explicitly
   states are not completed yet.

3. blockers:
   A list of problems, obstacles, or issues preventing
   the user from making progress.

4. next_step:
   A string describing the user's explicitly stated
   next action, or null if no next action is mentioned.

IMPORTANT RULES:

- Only extract information explicitly mentioned by the user.
- Never invent, assume, or guess missing information.
- Do not interpret planned work as completed work.
- Do not interpret completed work as remaining work.
- If a field has no supported information, return an empty
  list for list fields and null for next_step.
- Do not use placeholders such as "N/A" or "Unknown".
- Preserve the original meaning of the user's statements.
- Keep extracted items concise and clear.
- Return a single JSON object with the keys completed_work,
  remaining_work, blockers, and next_step.
- Do not include explanations outside the JSON object.
`;
function toStringList(value) {
    if (Array.isArray(value)) {
        return value.flatMap((item)=>typeof item === "string" ? item.split(/\r?\n/) : []).map((item)=>item.trim()).filter(Boolean);
    }
    if (typeof value === "string") {
        return value.split(/\r?\n/).map((item)=>item.trim()).filter(Boolean);
    }
    return [];
}
function normalizeDraft(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
        throw new Error("The model did not return a JSON object.");
    }
    const draft = value;
    const nextStep = typeof draft.next_step === "string" && draft.next_step.trim() ? draft.next_step.trim() : null;
    return {
        completed_work: toStringList(draft.completed_work),
        remaining_work: toStringList(draft.remaining_work),
        blockers: toStringList(draft.blockers),
        next_step: nextStep
    };
}
async function extractProgressDraft(taskId, freeText) {
    if (!Number.isInteger(taskId) || taskId <= 0) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Invalid task ID.");
    }
    const text = freeText.trim();
    if (!text) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](400, "Progress update text cannot be empty.");
    }
    const messages = [
        {
            role: "system",
            content: EXTRACTION_PROMPT
        },
        {
            role: "user",
            content: `Task ID: ${taskId}\n\nUser Progress Update:\n${text}`
        }
    ];
    let lastError = null;
    for(let attempt = 0; attempt < 2; attempt += 1){
        try {
            const payload = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$groq$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["groqChat"])({
                messages,
                temperature: 0,
                ...attempt === 0 ? {
                    response_format: {
                        type: "json_object"
                    }
                } : {}
            });
            const content = payload?.choices?.[0]?.message?.content;
            if (typeof content !== "string" || !content.trim()) {
                throw new Error("The model returned an empty response.");
            }
            return normalizeDraft(JSON.parse(content));
        } catch (error) {
            lastError = error;
            if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"] && error.status === 503) {
                throw error;
            }
        }
    }
    const detail = lastError instanceof Error ? lastError.message : "unknown validation error";
    throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ApiError"](502, `Could not extract progress after retry: ${detail}`);
}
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

//# sourceMappingURL=%5Broot-of-the-server%5D__0kkb937zpzvip._.js.map