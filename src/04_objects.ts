type count = { [k: string]: number }

type count1 = Record<"likes" | "views" | "shared", number>

const c1: count = { whatever: 1 }
const c2: count1 = { likes: 1, views: 2, shared: 3 }
console.log(c1, c2);

function printId(id: number | string) {
  console.log("Your ID is: " + id);
}
// OK
printId("101");

const obj = {id: 1};
obj["id"] = 1011;
// OK
printId(obj["id"]);