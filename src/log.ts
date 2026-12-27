// Structured JSON logging — same convention as the other Lumaris workers.
const NAME = "worker_name";

export type LogFields = Record<string, unknown>;

function emit(lvl: "info" | "warn" | "error", ev: string, fields: LogFields = {}) {
  try {
    console[lvl](JSON.stringify({ w: NAME, lvl, ev, ...fields }));
  } catch { /* le logging ne doit jamais lever */ }
}

export const logInfo = (ev: string, fields?: LogFields) => emit("info", ev, fields);
export const logWarn = (ev: string, fields?: LogFields) => emit("warn", ev, fields);
export const logError = (ev: string, fields?: LogFields) => emit("error", ev, fields);
export const errMsg = (e: unknown) => (e instanceof Error ? e.message : String(e));
