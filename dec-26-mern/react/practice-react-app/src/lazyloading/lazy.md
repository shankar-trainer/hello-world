Lazy Loading in React

Lazy loading in React is a technique used to load components, images, or other resources only when they are needed instead of loading everything at once.

It helps improve:

- Initial page load speed.
- Application performance.
- Bundle size.
- User experience.

1. Lazy loading components using React.lazy()

React provides React.lazy() to load components dynamically.

Normal loading

jsx

import Dashboard from "./Dashboard";

function App() {
  return (
    <div>
      <Dashboard />
    </div>
  );
}

export default App;

Here, the Dashboard component is included in the initial JavaScript bundle.

Lazy loading

jsx

import React, { lazy, Suspense } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

function App() {
  return (
    <div>
      <Suspense fallback={<h2>Loading...</h2>}>
        <Dashboard />
      </Suspense>
    </div>
  );
}

export default App;

How does it work?

1. lazy() dynamically imports the Dashboard component.
2. React loads the component only when it is first rendered.
3. Suspense displays fallback UI while the component is loading.
4. Once loaded, React displays the Dashboard component.

2. Lazy loading with React Router

Lazy loading is especially useful when an application has multiple pages.

jsx

import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const Home = lazy(() => import("./Home"));
const About = lazy(() => import("./About"));
const Contact = lazy(() => import("./Contact"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<h2>Loading Page...</h2>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;

Now each page can be loaded separately when needed.

3. Lazy loading images

For images, HTML provides a built-in loading="lazy" attribute.

jsx

function App() {
  return (
    <div>
      <img
        src="/images/photo1.jpg"
        alt="Photo"
        loading="lazy"
      />
    </div>
  );
}

The browser delays loading the image until it approaches the visible area of the page.

4. Lazy loading vs normal loading

Feature | Normal loading | Lazy loading
Loading | Immediately | When needed
Initial bundle | Usually larger | Usually smaller
Initial load speed | Can be slower | Often faster
Network usage | More upfront | Deferred
User experience | Can have longer initial load | Often better initial experience

5. How lazy loading works internally

User opens application

React loads the main bundle

User navigates to Dashboard

Dashboard JavaScript chunk downloads

Dashboard component renders

6. Important interview questions

Q1. What is lazy loading in React?

Lazy loading is a performance optimization technique that delays loading components until they are required.

Q2. Why do we use Suspense?

Suspense displays fallback UI while a lazy-loaded component is being downloaded.

Q3. What is the difference between React.lazy() and dynamic import?

- import() is a JavaScript feature that dynamically loads a module.
- React.lazy() uses dynamic import to load React components on demand.

Q4. Can we use React.lazy without Suspense?

No. A lazy-loaded component needs a Suspense boundary to handle its loading state.

Q5. What is code splitting?

Code splitting divides a large JavaScript bundle into smaller chunks that can be loaded independently.

Remember: Lazy loading is commonly implemented using React.lazy() and Suspense, while code splitting is the underlying bundling technique that makes it possible.


---
lazy loading example in react

In React, lazy loading means loading components or resources only when they are needed instead of loading everything when the application starts.

React provides React.lazy() and Suspense to implement lazy loading.

1. Basic lazy loading example in React

App.js

jsx

import React, { Suspense, lazy } from "react";

// Lazy load the component
const About = lazy(() => import("./About"));

function App() {
  return (
    <div>
      <h1>React Lazy Loading Example</h1>

      <Suspense fallback={<h3>Loading...</h3>}>
        <About />
      </Suspense>
    </div>
  );
}

export default App;

About.js

jsx

function About() {
  return (
    <div>
      <h2>About Component</h2>
      <p>This component is loaded lazily!</p>
    </div>
  );
}

export default About;

How it works:

1. lazy() dynamically imports the component.
2. React downloads the component only when it is rendered.
3. Suspense displays fallback UI while the component is loading.
4. Once loaded, React renders the component.

2. Lazy loading with React Router

You can also lazy-load pages in a React application.

jsx

import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const Home = lazy(() => import("./Home"));
const About = lazy(() => import("./About"));
const Contact = lazy(() => import("./Contact"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<h2>Loading page...</h2>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;

Here, each page is loaded when its corresponding route is rendered.

3. Lazy loading images

You can use the native HTML loading="lazy" attribute.

jsx

function App() {
  return (
    <div>
      <h1>Lazy Loading Images</h1>

      <img
        src="/images/photo1.jpg"
        alt="Photo 1"
        loading="lazy"
      />

      <img
        src="/images/photo2.jpg"
        alt="Photo 2"
        loading="lazy"
      />
    </div>
  );
}

export default App;

Images load when they approach the browser's viewport.

4. Difference between normal loading and lazy loading

Normal loading | Lazy loading
Loads components immediately | Loads components when needed
Can increase initial bundle size | Reduces initial bundle size
May increase initial loading time | Can improve initial loading performance
Suitable for frequently needed components | Suitable for large or rarely used components

5. Real-world use cases

- Dashboard pages with multiple modules.
- Admin panels with different sections.
- E-commerce product details.
- Large forms and reports.
- Routes and page-level components.
- Images below the visible screen.

Interview question: What is the difference between React.lazy() and Suspense?

- React.lazy() is used to dynamically import a component.
- Suspense is used to display fallback UI while waiting for that component to load.

Important: React.lazy() works with default exports directly. For named exports, you need to transform the import into an object containing a default property.

---
Yes! Suspense is a built-in React component.

It lets you display fallback UI (such as a loading spinner or message) while its child components are waiting for something, such as a lazy-loaded component.

Syntax

jsx

import { Suspense } from "react";

<Suspense fallback={<h2>Loading...</h2>}>
  <MyComponent />
</Suspense>

How does it work?

1. React tries to render MyComponent.
2. If the component is not loaded yet, React displays the fallback.
3. Once the component finishes loading, React displays MyComponent instead.

Important points

- Suspense is a React component, not a hook.
- fallback is a required prop.
- It can wrap one or multiple child components.
- It works with React.lazy() for code splitting.
- It can also support Suspense-enabled data fetching and other Suspense-enabled features.

Interview tip: React.lazy() handles dynamic component importing, whereas Suspense handles the loading state while waiting.

---
In React, fallback is a prop of the Suspense component that specifies what UI should be displayed while a child component is loading.

In simple words, fallback means temporary UI shown until the actual component is ready.

Example

jsx

import React, { lazy, Suspense } from "react";

const About = lazy(() => import("./About"));

function App() {
  return (
    <div>
      <h1>My Application</h1>

      <Suspense fallback={<h2>Loading...</h2>}>
        <About />
      </Suspense>
    </div>
  );
}

export default App;

How it works

React starts loading About component

Loading...

Fallback UI is displayed

About Component

Actual component is displayed

What can we pass inside fallback?

You can pass any valid React element.

jsx

// Simple text
<Suspense fallback={<p>Loading...</p>}>

// Spinner
<Suspense fallback={<div>⏳ Please wait...</div>}>

// Custom component
<Suspense fallback={<Loader />}>

Interview answer

Q: What is fallback in React Suspense?

Fallback is a prop of the Suspense component that accepts a React element and displays it while the child component is suspended (for example, during lazy loading). Once loading completes, React renders the actual component instead.