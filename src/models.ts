export type User = {
  id: string;
  name: string;
  age?: number;
};
export const alice: User = { id: "u1", name: "Alice", age: 25 };
export const bob: User = { id: "u2", name: "Bob" };