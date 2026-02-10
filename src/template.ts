export type LogLevel = "info" | "warn" | "error";
export type LogSourceType = "api" | "database" | "auth";
export type LogMessage = `${LogLevel}: ${string}`;
export type  LogSource= `${LogSourceType}_${number}`;

export function createLogEntry(message: LogMessage, source: LogSource) {
    return `[${source}] LOG ${message}`;
}

console.log(createLogEntry("info: user logged in", "api_123"));
console.log(createLogEntry("warn: database connection slow", "database_456"));
console.log(createLogEntry("error: security breach detected", "auth_789"));