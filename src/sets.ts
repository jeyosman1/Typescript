export function findNumUniqueLabels(formattedAddresses: string[]): number {
  const set = new Set(formattedAddresses);
  return set.size;
}

// Test it
const input = ["spam", "urgent", "update", "spam"];
console.log("Input:", input);
console.log("Output:", findNumUniqueLabels(input));
