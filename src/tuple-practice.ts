// ===================================
// TUPLES vs ARRAYS Practice
// ===================================

console.log("=== 1. ARRAY - Same Type, Flexible Length ===");
let scores: number[] = [85, 90, 78];
console.log("Original scores:", scores);
scores.push(95);  // ✅ Can add more
console.log("After push:", scores);
// scores[0] = "A";  // ❌ Uncomment to see error - must be number

console.log("\n=== 2. TUPLE - Fixed Positions, Different Types ===");
let user: [string, number, boolean] = ["Alice", 25, true];
//         ↑        ↑       ↑
//       name     age    active
console.log("User tuple:", user);
console.log("Name:", user[0]);   // string
console.log("Age:", user[1]);    // number
console.log("Active:", user[2]); // boolean

// user[1] = "twenty-five";  // ❌ Uncomment to see error - must be number
// user[3] = "extra";         // ❌ Uncomment to see error - only 3 positions


console.log("\n=== 3. THE TUPLE PUSH QUIRK! ===");
let tuple: [number, string, boolean] = [7, "hello", true];
console.log("Original tuple:", tuple);
console.log("Tuple length:", tuple.length);  // 3

// ⚠️ TypeScript ALLOWS push() on tuples (this is a known limitation!)
tuple.push(999);
console.log("After push(999):", tuple);
console.log("New length:", tuple.length);  // 4

// BUT: TypeScript still thinks it only has 3 items!
console.log("\nTypeScript's view:");
console.log("tuple[0]:", tuple[0]);  // TypeScript knows: number
console.log("tuple[1]:", tuple[1]);  // TypeScript knows: string
console.log("tuple[2]:", tuple[2]);  // TypeScript knows: boolean
console.log("tuple[3]:", tuple[3]);  // TypeScript thinks: undefined! (but it's 999)


console.log("\n=== 4. WHY DOES THIS HAPPEN? ===");
console.log("At runtime, tuples are just JavaScript arrays.");
console.log("Array methods like push() still work!");
console.log("TypeScript's type system doesn't fully prevent this.");


console.log("\n=== 5. HOW TO PREVENT IT: Use 'as const' or 'readonly' ===");

// Option 1: readonly tuple
let readonlyTuple: readonly [number, string, boolean] = [1, "hi", false];
// readonlyTuple.push(999);  // ❌ Uncomment to see error - can't modify
console.log("Readonly tuple:", readonlyTuple);

// Option 2: as const (makes everything readonly)
let constTuple = [10, "world", true] as const;
// constTuple.push(999);  // ❌ Uncomment to see error - can't modify
console.log("Const tuple:", constTuple);


console.log("\n=== 6. PRACTICAL EXAMPLE ===");

// Good use case for tuples: coordinates
type Point2D = [number, number];
type Point3D = [number, number, number];

let point2D: Point2D = [10, 20];
let point3D: Point3D = [10, 20, 30];

console.log("2D Point:", point2D);
console.log("3D Point:", point3D);

// Destructuring with clear meaning
let [x, y] = point2D;
console.log(`X: ${x}, Y: ${y}`);


console.log("\n=== 7. WHEN TO USE WHICH? ===");
console.log("Use ARRAY when:");
console.log("  - All items are the same type");
console.log("  - Length can vary");
console.log("  - Example: list of names, shopping cart items");

console.log("\nUse TUPLE when:");
console.log("  - Fixed structure with specific types");
console.log("  - Each position has specific meaning");
console.log("  - Example: [name, age], [x, y, z], [id, timestamp]");


console.log("\n=== 8. YOUR CHALLENGE ===");
console.log("Create a tuple for a book: [title: string, pages: number, isAvailable: boolean]");
console.log("Try to add a 4th element and see what happens!");
