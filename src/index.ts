import { username, age } from "./variables.js";
import { sum } from "./utils.js";
import { scores } from "./arrays.js";
import { start, end } from "./tuples.js";
import { alice, bob } from "./models.js";
import { greet, getAge } from "./user-utils.js";

console.log(username, age);
console.log("Сумма:", sum(5, 7));
console.log("Оценки:", scores);
console.log("Координаты:", start, end);

greet(alice);
greet(bob);
console.log("Возраст Alice:", getAge(alice));
console.log("Возраст Bob:", getAge(bob));