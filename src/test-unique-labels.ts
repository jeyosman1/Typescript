import { findNumUniqueLabels } from "./utils";

// Test case 1
const test1 = ["spam", "urgent", "updates", "spam"];
const result1 = findNumUniqueLabels(test1);
console.log("Test 1:", test1);
console.log("Expected: 3, Got:", result1);
console.log("✓ Pass" + (result1 === 3 ? "" : " FAIL!"));

console.log();

// Test case 2
const test2 = ["promo", "promo", "promo", "promo"];
const result2 = findNumUniqueLabels(test2);
console.log("Test 2:", test2);
console.log("Expected: 1, Got:", result2);
console.log("✓ Pass" + (result2 === 1 ? "" : " FAIL!"));
