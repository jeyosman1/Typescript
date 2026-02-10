"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const c1 = { whatever: 1 };
const c2 = { likes: 1, views: 2, shared: 3 };
console.log(c1, c2);
function printId(id) {
    console.log("Your ID is: " + id);
}
// OK
printId("101");
const obj = { id: 1 };
obj["id"] = 1011;
// OK
printId(obj["id"]);
//# sourceMappingURL=04_objects.js.map