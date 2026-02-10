let username: string = "John";
let age: number = 30;
let isStudent: boolean = true;
const big: bigint = 2n **63n-1n;
// const mix = big + age;
const TOKEN: unique symbol = Symbol('token')
console.log(`Username: ${username}, Age: ${age}, Is Student: ${isStudent}, BigInt Max: ${big.toString()}`);
console.log(TOKEN);

