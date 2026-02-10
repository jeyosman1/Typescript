export type Mail = {
  from: string;
  to: string[];
  subject: string;
  body: string;
  urgent: boolean;
};

export function processMail(mail: Mail) {
  return `FROM: ${mail.from}
TO: ${mail.to}
SUBJECT: ${mail.urgent ? "[URGENT] " : ""}${mail.subject}
BODY: ${mail.body}`;
}
// type Spaceship = {
//   name: string;
//   speed: number;
// }// ✓ Meets minimum + has extras
// const falcon = {
//   name: "Millennium Falcon",  // ✓ Has name
//   speed: 75,                   // ✓ Has speed
//   weapons: 4,                  // Extra - OK!
//   crew: 6                      // Extra - OK!
// }
// // function pilot(ship: Spaceship) {
// //   return `Piloting ${ship.name} at ${ship.speed} kph`;
// // }

// function pilot(ship: Spaceship) {
//   const shipWithExtras = ship as typeof falcon;
//   console.log(`Weapons: ${shipWithExtras.weapons}`);
//   console.log(`Crew: ${shipWithExtras.crew}`);
// }

// console.log(pilot(falcon));
// console.log(pilot( {
//   name: "Millennium Falcon",  // ✓ Has name
//   speed: 75,                   // ✓ Has speed
//   weapons: 4,                  // Extra - OK!
//   crew: 6                      // Extra - OK!
// }));
// // @errors: 2322
// type One = { p: string };
// interface Two {
//   p: string;
// }
// class Three {
//   p = "Hello";
// }

// let x: One = { p: "hi" };
// let two: Two = x;
// let three = new Three();
// console.log(x, two, three);  // ← Changed dot to comma

// 
//export type Address = {};

// const a = {};
// a.name = "John Doe";

// const a: { [key: string]: string } = {};
// a.name = "John Doe";  // ✓ Works!

export function findNumUniqueLabels(labels: string[]): number {
  const set = new Set(labels);
  return set.size;
}
