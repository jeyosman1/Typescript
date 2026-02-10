"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setPriority = setPriority;
function setPriority(level) {
    switch (level) {
        case "high":
            return 0;
        case "medium":
            return 1;
        case "low":
            return 2;
        default:
            return 0;
    }
}
setPriority("high");
//# sourceMappingURL=practice.js.map