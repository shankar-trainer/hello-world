# CSS Media Query Tutorial

A CSS media query is used to make a website responsive. It allows you to apply different CSS styles depending on the device's screen size, orientation, or other characteristics.

For example:

- Desktop: Show a navigation menu horizontally.
- Tablet: Adjust font sizes and spacing.
- Mobile: Display content in a single column.

## 1. Basic media query syntax

css

```css
@media (condition) {
    /* CSS rules */
}
```

Example:

css

```css
@media (max-width: 600px) {
    body {
        background-color: lightblue;
    }
}
```

Explanation: When the screen width is 600px or less, the background becomes light blue.

## 2. Common media query breakpoints

| Device | Screen width |
| --- | --- |
| Mobile | 320px – 480px |
| Tablet | 481px – 768px |
| Laptop | 769px – 1024px |
| Desktop | 1025px and above |

These are common starting points, not fixed rules.

## 3. Different media query examples

### A. Mobile screen

css

```css
@media (max-width: 480px) {
    h1 {
        font-size: 24px;
    }

    p {
        font-size: 14px;
    }
}
```

### B. Tablet screen

css

```css
@media (min-width: 481px) and (max-width: 768px) {
    h1 {
        font-size: 32px;
    }
}
```

### C. Desktop screen

css

```css
@media (min-width: 1025px) {
    h1 {
        font-size: 48px;
    }
}
```

## 4. Max-width vs Min-width

| Property | Meaning |
| --- | --- |
| `max-width` | Applies styles below or equal to a width |
| `min-width` | Applies styles above or equal to a width |

Example:

css

```css
/* Mobile */
@media (max-width: 600px) {
    .box {
        width: 100%;
    }
}

/* Desktop */
@media (min-width: 601px) {
    .box {
        width: 50%;
    }
}
```

## 5. Complete responsive website example

HTMLWrap linesCopy code

```html

<!DOCTYPE html>
<html>
<head>
    <title>Media Query Tutorial</title>

    <style>
        * {
            box-sizing: border-box;
        }

        body {
            font-family: Arial;
            margin: 0;
        }

        .container {
            display: flex;
            gap: 20px;
            padding: 20px;
        }

        .box {
            background: royalblue;
            color: white;
            padding: 40px;
            flex: 1;
            text-align: center;
        }

        /* Tablet */
        @media (max-width: 768px) {
            .container {
                flex-wrap: wrap;
            }

            .box {
                flex: 1 1 40%;
            }
        }

        /* Mobile */
        @media (max-width: 480px) {
            .container {
                flex-direction: column;
            }

            .box {
                width: 100%;
            }
        }
    </style>
</head>

<body>

    <div class="container">
        <div class="box">Box 1</div>
        <div class="box">Box 2</div>
        <div class="box">Box 3</div>
    </div>

</body>
</html>
```

## 6. Other useful media queries

Change layout orientation:

css

```css
@media (orientation: landscape) {
    body {
        background: lightgreen;
    }
}
```

Target portrait screens:

css

```css
@media (orientation: portrait) {
    body {
        background: lightyellow;
    }
}
```

Combine conditions:

css

```css
@media (min-width: 600px) and (max-width: 900px) {
    .container {
        background: orange;
    }
}
```

## 7. Important tips

- Use the viewport meta tag:

HTMLWrap linesCopy code

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

- Prefer mobile-first CSS.
- Use flexible layouts with Flexbox and Grid.
- Test your website at different screen sizes.
- Avoid relying on fixed widths.

## 8. Practice exercises

Try these exercises to improve your skills:

1. Change the background color on mobile screens.
2. Make three boxes display in one row on desktop.
3. Make the same boxes display vertically on mobile.
4. Hide a navigation menu below 600px.
5. Change heading font size for mobile, tablet, and desktop.

What would you like to learn next?

- CSS Media Queries from beginner to advanced with practical examples.
- 20 media query interview questions and answers.
- Responsive website project using HTML and CSS.
- Media queries with Flexbox and CSS Grid.