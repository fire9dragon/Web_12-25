console.log("Laboratory Work 11\n");

// Task 1: 
console.log("1. Replace 'JavaScript' with 'JS' (case insensitive):");
let str1 = "JavaScript is great. I love javascript!";
let result1 = str1.replace(/javascript/gi, "JS");
console.log("Before: " + str1);
console.log("After: " + result1 + "\n");

// Task 2:
console.log("2. Replace numbers with '[number]':");
let str2 = "I have 3 apples and 5 oranges.";
let result2 = str2.replace(/\d+/g, "[number]");
console.log("Before: " + str2);
console.log("After: " + result2 + "\n");

// Task 3:
console.log("3. Words starting with a consonant:");
let str3 = "apple banana cherry dog elephant";
let result3 = str3.match(/\b[^aeiouAEIOU]\w+/g);
console.log("String: " + str3);
console.log("Result: " + JSON.stringify(result3) + "\n");

// Task 4: 
console.log("4. Swap first and last name:");
let str4 = "Ivan Petrov, Maria Sidorova";
let result4 = str4.replace(/(\w+) (\w+)/g, "$2 $1");
console.log("Before: " + str4);
console.log("After: " + result4 + "\n");

// Task 5: 
console.log("5. Email validation:");
let email = "test@example.com";
let regex5 = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
console.log("Email: " + email);
console.log("Valid: " + regex5.test(email) + "\n");

// Task 6: 
console.log("6. Extract domain and zone:");
let url = "https://example.com";
let result6 = url.match(/https?:\/\/([a-z]+)\.([a-z]{2,})/);
console.log("URL: " + url);
if (result6) {
    console.log("Domain: " + result6[1]);
    console.log("Zone: " + result6[2]);
} else {
    console.log("No matches found");
}
console.log();

// Task 7: 
console.log("7. Double the numbers:");
let str7 = "2 4 6 8";
let result7 = str7.replace(/\d+/g, match => match * 2);
console.log("Before: " + str7);
console.log("After: " + result7 + "\n");

// Task 8: 
console.log("8. Split by punctuation marks:");
let str8 = "Hello, world! How are you?";
let result8 = str8.split(/[,!? ]+/);
console.log("String: " + str8);
console.log("Array: " + JSON.stringify(result8) + "\n");