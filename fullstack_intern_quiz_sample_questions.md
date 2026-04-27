# Fullstack Intern Quiz — Sample Questions

## Scoring Overview

Total suggested score: 100 points.

- JavaScript: 40 points
- Web basics: 20 points
- Logic/debugging: 25 points
- Motivation/potential: 15 points

---

# JavaScript Basics

## 1. What will be printed?

```js
const a = [1, 2];
const b = a;
b.push(3);
console.log(a.length);
```

Options:
- A. 2
- B. 3
- C. undefined
- D. Error

Correct answer: B
Category: JavaScript
Points: 4

---

## 2. What is the result of `typeof null`?

Options:
- A. "null"
- B. "object"
- C. "undefined"
- D. "boolean"

Correct answer: B
Category: JavaScript
Points: 3

---

## 3. What is the difference between `let` and `const`?

Expected answer:
`let` allows reassignment. `const` does not allow reassignment of the variable binding. For objects and arrays, the content can still be changed.

Category: JavaScript
Points: 5

---

## 4. What will be printed?

```js
let count = 0;
count++;
console.log(count);
```

Options:
- A. 0
- B. 1
- C. undefined
- D. Error

Correct answer: B
Category: JavaScript
Points: 3

---

## 5. What does `Array.prototype.map()` do?

Options:
- A. Changes every item and returns a new array
- B. Removes items from an array
- C. Sorts an array
- D. Finds only the first matching item

Correct answer: A
Category: JavaScript
Points: 4

---

## 6. What will this function return?

```js
function sum(a, b) {
  return a + b;
}

sum(2, 3);
```

Options:
- A. 2
- B. 3
- C. 5
- D. undefined

Correct answer: C
Category: JavaScript
Points: 3

---

## 7. What is a Promise in JavaScript?

Expected answer:
A Promise represents a future result of an asynchronous operation. It can be pending, fulfilled, or rejected.

Category: JavaScript
Points: 5

---

## 8. Write a function that returns the sum of even numbers.

Example:

```js
sumEven([1, 2, 3, 4, 5, 6]); // 12
```

Expected solution example:

```js
function sumEven(numbers) {
  return numbers
    .filter((n) => n % 2 === 0)
    .reduce((sum, n) => sum + n, 0);
}
```

Category: JavaScript / Coding
Points: 8

---

# HTML / CSS / Web Basics

## 9. Which HTML tag is the best choice for a clickable form button?

Options:
- A. div
- B. span
- C. button
- D. p

Correct answer: C
Category: Web
Points: 3

---

## 10. What is semantic HTML?

Expected answer:
Semantic HTML means using tags that describe the meaning of content, for example `header`, `main`, `nav`, `article`, `button`, and `form`.

Category: Web
Points: 4

---

## 11. What happens when a browser opens a website URL?

Expected answer:
The browser sends an HTTP request, receives a response, downloads HTML/CSS/JS, parses it, and renders the page.

Category: Web
Points: 5

---

## 12. What does CSS `display: flex` help with?

Options:
- A. Working with layout and alignment
- B. Sending HTTP requests
- C. Storing data in a database
- D. Creating JavaScript functions

Correct answer: A
Category: CSS
Points: 3

---

## 13. What is an API?

Expected answer:
An API is an interface that allows one part of a system or application to communicate with another, often using HTTP requests in web apps.

Category: Web / Backend
Points: 5

---

# Backend Basics

## 14. What is the difference between frontend and backend?

Expected answer:
Frontend is the part users interact with in the browser. Backend handles server logic, database operations, authentication, and APIs.

Category: Backend
Points: 4

---

## 15. What is a database used for?

Options:
- A. To permanently store and query data
- B. To style a webpage
- C. To make buttons clickable
- D. To compile CSS

Correct answer: A
Category: Backend
Points: 3

---

## 16. Which HTTP method is usually used to create a new resource?

Options:
- A. GET
- B. POST
- C. DELETE
- D. OPTIONS

Correct answer: B
Category: Backend / HTTP
Points: 3

---

## 17. What is authentication?

Expected answer:
Authentication is the process of verifying who the user is, for example by login and password, token, or magic link.

Category: Backend / Security
Points: 4

---

# Logic and Debugging

## 18. A page loads slowly. What would you check first?

Good answers:
- Network tab
- Large API responses
- Slow backend requests
- Large images or JavaScript bundles
- Console errors

Category: Debugging
Points: 5

---

## 19. A button is visible but not clickable. What could be the reason?

Options:
- A. The button is disabled
- B. Another invisible element is covering it
- C. CSS `z-index` issue
- D. All of the above

Correct answer: D
Category: Debugging
Points: 4

---

## 20. Find the bug.

```js
function getFirstItem(items) {
  return item[0];
}
```

Expected answer:
The function receives `items`, but tries to use `item`. It should be `items[0]`.

Category: Debugging / JavaScript
Points: 4

---

## 21. What would you do if you receive a task and do not know how to solve it?

Strong answer should include:
- Clarify requirements
- Break the task into smaller parts
- Search documentation
- Try a small solution
- Ask for help with specific questions after trying

Category: Potential / Mindset
Points: 6

---

## 22. You see an error in the browser console. What information is useful for debugging?

Good answers:
- Error message
- Stack trace
- File and line number
- Steps to reproduce
- Network request details
- Recent code changes

Category: Debugging
Points: 5

---

# Motivation and Potential

## 23. Why do you want to join a web development internship?

Good answer signals:
- Clear motivation
- Interest in building real applications
- Willingness to learn
- Some personal effort already made

Category: Motivation
Points: 5

---

## 24. Describe one web project, course task, or personal experiment you have built or tried to build.

Good answer signals:
- Specific details
- Candidate can explain their role
- Candidate can explain what was hard
- Candidate can explain what they learned

Category: Motivation / Experience
Points: 5

---

## 25. What is more important for a beginner developer: knowing all answers immediately or being able to learn and debug? Explain why.

Expected answer:
The best answer should emphasize learning ability, problem-solving, persistence, and asking good questions.

Category: Potential
Points: 5
