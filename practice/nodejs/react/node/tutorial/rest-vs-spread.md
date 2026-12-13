In JavaScript, Rest (`...`) and Spread (`...`) operators use the same three dots, but they perform opposite operations.

- Rest operator: Collects multiple values into a single array or object.
- Spread operator: Expands an array or object into individual values or properties.

## 1. Rest operator (`...`)

Rest collects multiple elements into one variable.

Example 1: Function parameters

javascript

```javascript
function sum(...numbers) {
    console.log(numbers);
    // [10, 20, 30, 40]

    return numbers.reduce((a, b) => a + b, 0);
}

console.log(sum(10, 20, 30, 40));
// 100
```

Here, `...numbers` collects all arguments into an array.

Example 2: Array destructuring

javascript

```javascript
const [first, second, ...rest] = [1, 2, 3, 4, 5];

console.log(first);  // 1
console.log(second); // 2
console.log(rest);   // [3, 4, 5]
```

Example 3: Object destructuring

javascript

```javascript
const user = {
    name: "John",
    age: 25,
    city: "Delhi"
};

const { name, ...otherDetails } = user;

console.log(name);
// John

console.log(otherDetails);
// { age: 25, city: "Delhi" }
```

## 2. Spread operator (`...`)

Spread expands elements of an array or properties of an object.

Example 1: Combining arrays

javascript

```javascript
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const result = [...arr1, ...arr2];

console.log(result);
// [1, 2, 3, 4, 5, 6]
```

Example 2: Passing array elements as arguments

javascript

```javascript
const numbers = [10, 20, 30];

console.log(Math.max(...numbers));
// 30
```

Here, `...numbers` expands the array into individual arguments.

Example 3: Copying an array

javascript

```javascript
const original = [1, 2, 3];

const copy = [...original];

console.log(copy);
// [1, 2, 3]
```

Example 4: Copying and updating objects

javascript

```javascript
const user = {
    name: "John",
    age: 25
};

const updatedUser = {
    ...user,
    age: 26
};

console.log(updatedUser);
// { name: "John", age: 26 }
```

## 3. Rest vs Spread: Key differences

| Feature | Rest | Spread |
| --- | --- | --- |
| Purpose | Collects values | Expands values |
| Direction | Many → One | One → Many |
| Common use | Function parameters | Function arguments |
| Arrays | Collects elements | Expands elements |
| Objects | Collects remaining properties | Expands properties |

## 4. Important interview question

How do you identify whether `...` is Rest or Spread?

Look at where it is used:

javascript

```javascript
// REST: Collecting arguments
function test(...args) {
    console.log(args);
}

// SPREAD: Expanding an array
const arr = [1, 2, 3];

test(...arr);
```

- In `function test(...args)`, it is Rest.
- In `test(...arr)`, it is Spread.

Interview tipRemember this simple rule:

- Rest = Pack values together.
- Spread = Unpack values apart.

## 5. Test your understanding

Question 1. What is \`...\` in this example?

function add(...nums) {}

Spread

Rest

Question 2. What is \`...\` in this example?

const newArr = \[...oldArr\];

Spread

Rest

Question 3. What will this output?

const \[a, ...b\] = \[1, 2, 3\]; console.log(b);

2

\[2, 3\]

\[1, 2, 3\]

 Check answers