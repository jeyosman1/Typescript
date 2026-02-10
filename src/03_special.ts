let title: string = "TypeScript Special Types";


function reverse(input: string): string {
  return input.split(' ').reverse().join(' ');
}
function log(message: string): void {
  console.log(message);
}
console.log(reverse(title));
log("Jeylani logged")