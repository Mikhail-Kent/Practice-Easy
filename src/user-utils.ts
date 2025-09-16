import { User } from "./models.js";
export function greet(u: User): void {
  console.log("Привет,", u.name);
}

export function getAge(u: User): number | undefined {
  return u.age;
}