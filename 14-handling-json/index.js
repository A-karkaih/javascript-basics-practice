const names = ["Alice", "Bob", "Charlie"];
const persons = [
  { name: "Alice", age: 30 },
  { name: "Bob", age: 25 },
  { name: "Charlie", age: 35 },
];
// *************** Converting to JSON Strings **************
// Convert the array to a JSON string names
const jsonString = JSON.stringify(names);
console.log(jsonString); // Output: '["Alice","Bob","Charlie"]'

// Convert the array of objects to a JSON string
const jsonPersons = JSON.stringify(persons);
console.log(jsonPersons); // Output: '[{"name":"Alice","age":30},{"name":"Bob","age":25},{"name":"Charlie","age":35}]'

// *************** Parsing JSON Strings **************

// Convert the JSON string back to an array
const parsedNames = JSON.parse(jsonString);
console.log(parsedNames); // Output: ["Alice", "Bob", "Charlie"]
// Convert the JSON string back to an array of objects
const parsedPersons = JSON.parse(jsonPersons);
console.log(parsedPersons); // Output: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]

// *************** Handling  JSON file  **********
// fetch the JSON file and parse its content

fetch("people.json")
  .then((response) => response.json())
  .then((data) => {
    console.log("Using fetch with then/catch");
    data.forEach((element) => console.log(element));
  })
  .catch((error) => {
    console.error("Error fetching JSON:", error);
  });

//   async/await

async function fetchAndParseJSON() {
  try {
    const response = await fetch("people.json");
    const data = await response.json();
    console.log("Using async/await");
    data.forEach((element) => console.log(element));
    
  } catch (err) {
    console.error("Error fetching JSON:", err);
  }
}

fetchAndParseJSON();
