function interpolateComment(id: number, comment: string, comments: (string | number)[]): void {
  // const index = comments.indexOf(id);
    const index = comments.findIndex(item => item === id);

  if (index !== -1) {
    comments[index] = comment;
  }
  console.log(comments);
}

const comments: (string | number)[] = [1, "hello", 2, "world", 3, "typescript"];

interpolateComment(1, "first comment", comments);
interpolateComment(2, "second comment", comments);



// Good: Multiple references exist
const original = [1, 2, 3];
const backup = original;  // Both point to same array
const modified = [...original, 4];  // Safe - doesn't affect backup

console.log(original);
console.log(backup);
console.log(modified);