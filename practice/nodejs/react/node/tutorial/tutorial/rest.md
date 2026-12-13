The Rest operator (`...`) in JavaScript allows you to collect multiple elements into a single array or object.

It is represented by three dots: `...`

## 1. Rest operator in functions

It collects all remaining function arguments into an array.

javascript

```javascript
function sum(...numbers) {
    console.log(numbers);
}

sum(10, 20, 30, 40);
```

Output:

javascript

```javascript
[10, 20, 30, 40]
```

Example of calculating the sum:

javascript

```javascript
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(10, 20, 30)); // 60
```

## 2. Rest operator in array destructuring

It collects the remaining array elements into another array.

javascript

```javascript
const numbers = [10, 20, 30, 40, 50];

const [first, second, ...rest] = numbers;

console.log(first);  // 10
console.log(second); // 20
console.log(rest);   // [30, 40, 50]
```

## 3. Rest operator in object destructuring

It collects the remaining object properties into a new object.

javascript

```javascript
const user = {
    name: "Rahul",
    age: 25,
    city: "Delhi",
    country: "India"
};

const { name, age, ...rest } = user;

console.log(name); // Rahul
console.log(age);  // 25
console.log(rest);
```

Output:

javascript

```javascript
{
    city: "Delhi",
    country: "India"
}
```

## 4. Rest vs Spread operator

Both use `...`, but their purposes are different.

| Rest operator | Spread operator |
| --- | --- |
| Collects elements | Expands elements |
| Groups values | Unpacks values |
| Used in function parameters and destructuring | Used in arrays, objects and function calls |

Rest example:

javascript

```javascript
function show(...values) {
    console.log(values);
}

show(1, 2, 3);
```

Spread example:

javascript

```javascript
const arr1 = [1, 2, 3];

const arr2 = [...arr1, 4, 5];

console.log(arr2); // [1, 2, 3, 4, 5]
```

## 5\. Important rules of Rest operator

- Rest parameter must be the last parameter in a function.
- Only one rest parameter is allowed in a function.
- Rest parameter collects arguments into an array.
- In destructuring, rest must be the last element.

Invalid example:

javascript

```javascript
function test(...a, b) {
    // SyntaxError
}
```

## Practice question

What will be the output?

javascript

```javascript
function test(a, b, ...c) {
    console.log(a);
    console.log(b);
    console.log(c);
}

test(10, 20, 30, 40, 50);
```

Choose the correct output of `c`:

A. 30

B. \[30, 40, 50\]

C. \[10, 20, 30, 40, 50\]

D. 50

 Check answer