
# CSS Flexbox Tutorial – From Beginner to Advanced

CSS Flexbox (Flexible Box Layout) is a CSS layout system that helps you arrange elements in rows or columns, align them, distribute space, and create responsive layouts.

Flexbox is especially useful for:

- Navigation bars
- Centering elements
- Card layouts
- Login forms
- Responsive websites
- Aligning items horizontally or vertically

1. What is Flexbox?

To use Flexbox, apply display: flex to a parent element.

HTMLWrap linesCopy code

<div class="container">
    <div class="box">1</div>
    <div class="box">2</div>
    <div class="box">3</div>
</div>

css

.container {
    display: flex;
}

.box {
    width: 100px;
    height: 100px;
    background: orange;
    margin: 10px;
}

FLEXBOX RESULT

1

2

3

Items automatically appear in a row.

Important: The parent is called the Flex Container, and its children are called Flex Items.

2. flex-direction

    Controls the direction in which items are arranged.

There are four values:

Value | Meaning
row | Left to right
row-reverse | Right to left
column | Top to bottom
column-reverse | Bottom to top

css

.container {
    display: flex;
    flex-direction: row;
}

Try changing the direction:

Experiment: flex-direction

row row

row-reverse

column

column-reverse

1

2

3

Current CSS: flex-direction: row;

3. justify-content

Controls alignment along the main axis.

Common values:

Value | Meaning
flex-start | Start
flex-end | End
center | Center
space-between | Equal space between items
space-around | Space around items
space-evenly | Equal spacing everywhere

Example:

css

.container {
    display: flex;
    justify-content: center;
}

Experiment:

Experiment: justify-content

flex-start

flex-end

center center

space-between

space-around

space-evenly

1

2

3

Current CSS: justify-content: center;

4. align-items

Controls alignment along the cross axis.

Common values:

- flex-start – Align at the beginning.
- flex-end – Align at the end.
- center – Align in the center.
- stretch – Stretch items to fill the container (when their cross-size is auto).
- baseline – Align text baselines.

Example:

css

.container {
    display: flex;
    height: 300px;
    align-items: center;
}

Interactive example:

Experiment: align-items

flex-start

flex-end

center center

stretch

baseline

A

B

C

Current CSS: align-items: center;

Remember:

- justify-content → Main axis.
- align-items → Cross axis.

With flex-direction: row, the main axis is horizontal and cross axis is vertical.

With flex-direction: column, the main axis is vertical and cross axis is horizontal.

5. flex-wrap

By default, flex items try to fit on one line.

flex-wrap controls whether items can move to another line.

css

.container {
    display: flex;
    flex-wrap: wrap;
}

Three values:

- nowrap – All items stay on one line.
- wrap – Items move to the next line when necessary.
- wrap-reverse – Wrapped lines reverse their cross-axis order.

6. gap

Adds space between flex items.

css

.container {
    display: flex;
    gap: 20px;
}

You can also use:

css

.container {
    display: flex;
    row-gap: 10px;
    column-gap: 20px;
}

This is generally cleaner than adding margins to every child.

7. flex property (Important!)

The flex property controls how flex items grow or shrink.

css

.box {
    flex: 1;
}

For example:

HTMLWrap linesCopy code

<div class="container">
    <div class="box">1</div>
    <div class="box">2</div>
    <div class="box">3</div>
</div>

css

.container {
    display: flex;
}

.box {
    flex: 1;
}

All three boxes share the available space equally.

The shorthand is:

css

flex: grow shrink basis;

Example:

css

.box {
    flex: 1 1 200px;
}

- flex-grow – How much an item can grow.
- flex-shrink – How much an item can shrink.
- flex-basis – Initial size of an item.

8. align-self

Overrides align-items for an individual flex item.

css

.container {
    display: flex;
    align-items: center;
}

.box2 {
    align-self: flex-end;
}

Only the second box moves to the bottom of the cross axis.

9. order

Changes the visual order of flex items without changing the HTML structure.

css

.box1 {
    order: 3;
}

.box2 {
    order: 1;
}

.box3 {
    order: 2;
}

Smaller order values appear first. The default order is 0.

10. Real-world example: Navigation bar

Modern Navigation Bar Designs with Flexbox

pinterest.com (https://www.pinterest.com/pin/modern-navigation-bar-designs-with-flexbox--912541943225932809/?utm_source=chatgpt.com)

HTML:

HTMLWrap linesCopy code

<nav class="navbar">
    <div class="logo">MyWebsite</div>

    <div class="links">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Services</a>
        <a href="#">Contact</a>
    </div>
</nav>

CSS:

css

.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    background: #222;
    color: white;
}

.links {
    display: flex;
    gap: 20px;
}

.links a {
    color: white;
    text-decoration: none;
}

This creates a navigation bar with the logo on the left and links on the right.

11. Perfectly center an element

One of the most useful Flexbox tricks:

css

.container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
}

CENTERING RESULT

Centered!

Both properties work together to center an element horizontally and vertically.

12. Flexbox properties cheat sheet

Parent properties | Child properties
display | flex-grow
flex-direction | flex-shrink
flex-wrap | flex-basis
flex-flow | flex
justify-content | align-self
align-items | order
align-content |
gap |

13. Practice exercises

Try these yourself to understand Flexbox properly.

Flexbox knowledge test

0/5 answered

1. Which property activates Flexbox?

position: flex

display: flex

flex-direction: row

2. Which property centers items along the main axis?

align-items

justify-content

align-self

3. Which property moves items onto another line?

flex-wrap

flex-grow

order

4. Which property aligns one individual flex item differently?

align-content

justify-content

align-self

5. With flex-direction: column, what is the main axis?

Horizontal

Vertical

Diagonal

 Submit answers

My recommendation: Learn display: flex, flex-direction, justify-content, align-items, flex-wrap, and gap first. These six concepts will help you build most everyday Flexbox layouts.

Next, I can teach you CSS Grid vs Flexbox with practical projects, so you understand when to use each one.


Both querySelector() and getElementById() are JavaScript DOM methods used to select HTML elements, but they differ in how they find elements.

1. getElementById()

Selects an element using its ID.

Syntax:

javascript

document.getElementById("myId");

Example:

HTMLWrap linesCopy code

<h1 id="heading">Hello World</h1>

javascript

const element = document.getElementById("heading");

console.log(element);

- Selects an element by ID only.
- Does not require # before the ID.
- Returns the matching element or null.
- Generally faster for simple ID selection.

2. querySelector()

Selects the first element that matches a CSS selector.

Syntax:

javascript

document.querySelector("CSS_SELECTOR");

Examples:

javascript

// Select by ID
document.querySelector("#heading");

// Select by class
document.querySelector(".container");

// Select by tag
document.querySelector("h1");

// Select by attribute
document.querySelector("[type='text']");

- Supports IDs, classes, tags, attributes and complex CSS selectors.
- Uses CSS selector syntax.
- Returns only the first matching element or null.

3. Main differences

Feature | getElementById() | querySelector()
Select by ID | Yes | Yes
Select by class | No | Yes
Select by tag | No | Yes
CSS selectors | No | Yes
Returns | One element | First matching element
# required for ID | No | Yes
Performance | Generally faster | Slightly more overhead

4. Practical example

HTML:

HTMLWrap linesCopy code

<div id="box" class="container">
  Hello
</div>

JavaScript:

javascript

// Using getElementById
const a = document.getElementById("box");

// Using querySelector
const b = document.querySelector("#box");

console.log(a === b); // true

Both select the same element.

5. Bonus: querySelectorAll()

If you want to select all matching elements, use querySelectorAll().

HTMLWrap linesCopy code

<p class="text">First</p>
<p class="text">Second</p>
<p class="text">Third</p>

javascript

const elements = document.querySelectorAll(".text");

elements.forEach(element => {
    console.log(element.textContent);
});

querySelector() selects the first match, whereas querySelectorAll() selects all matches.

Which one should you use?

- Use getElementById() when selecting an element by ID.
- Use querySelector() when you need CSS selector flexibility.
- Use querySelectorAll() when you need multiple matching elements.

Interview tip: getElementById() is specifically designed for ID selection, while querySelector() is more flexible because it accepts CSS selectors.