const comments: (string | number)[] = [10, 2, 3];
function interpolateMultiple(
  comments: (string | number)[],
  ...replacements: [number, string][]
) {
  replacements.forEach(([id, comment]) => {
    const index = comments.indexOf(id);
    if (index !== -1) comments[index] = comment;
  });
}
interpolateMultiple(
  comments,
  [1, "first"],
  [2, "second"],
  [3, "third"]
);
console.log(comments);

export function collectSupportData(id: number, resolved: boolean) {
  const supportData = [];
  supportData.push("Support Session started");
  supportData.push(id);
  supportData.push(resolved);
  return supportData;
}
