# React Utility Dashboard

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square&logo=react&logoColor=black)
![Create React App](https://img.shields.io/badge/react--scripts-5.0.1-09D3AC?style=flat-square&logo=createreactapp&logoColor=white)
![CSS3](https://img.shields.io/badge/Styling-CSS3_Flexbox-1572B6?style=flat-square&logo=css3&logoColor=white)
![Version](https://img.shields.io/badge/Version-0.1.0-blueviolet?style=flat-square)

A modular single-page utility dashboard built with **React 19** functional components and **Hooks** (`useState`), featuring isolated component state, boundary-guarded state mutations, and zero-shift Flexbox card architecture.

---

## Architecture & Module Breakdown

```text
utility-dashboard/
├── public/
│   └── index.html              # Root mount node (#root) & viewport metadata
├── src/
│   ├── assets/
│   │   └── image/
│   │       └── logo.png        # Shared component header asset
│   ├── components/
│   │   ├── Counter.js          # Bounded counter widget (floor-clamped at 0)
│   │   └── Randomnumber.js     # PRNG widget generating integers in [0, 99]
│   ├── App.js                  # Dashboard shell & responsive flex container
│   ├── index.js                # React 19 createRoot entry & global stylesheet import
│   └── style.css               # Component design tokens, layout & utility classes
├── .gitignore
└── package.json
```

---

## Component Specifications

### 1. `<Counter />` (`src/components/Counter.js`)
Manages non-negative integer state via `useState(0)` with deterministic state transitions:

| Action | Handler | State Transition / Guard |
| :--- | :--- | :--- |
| **Increment (+)** | `Increment` | `count + 1` |
| **Reset** | `Reset` | Resets state to `0` |
| **Decrement (-)** | `Decrement` | Guarded by `if (count > 0)` to prevent negative underflow |

* **Zero-CLS Warning Rendering:** When `count > 0`, the `"Minimum Limit reached"` indicator toggles `.hidden` (`visibility: hidden`) instead of unmounting from the DOM, preserving vertical geometry and preventing button/card layout shifts.

### 2. `<RandomNumber />` (`src/components/Randomnumber.js`)
Manages nullable numeric state via `useState(null)`:

* **Initial State (`null`):** Renders a muted placeholder (`"No Number Generator yet"`) before first invocation.
* **Generation (`genrand`):** Computes `Math.floor(Math.random() * 100)` to produce a pseudo-random integer in the range `0–99`.

---

## Layout & UI Design Decisions (`src/style.css`)

* **Responsive Flex Grid (`.dashboard`):** Uses `display: flex`, `justify-content: center`, `gap: 50px`, and `flex-wrap: wrap` for side-by-side desktop alignment with automatic mobile stacking.
* **Uniform Card Geometry (`.card`, `.count`):** Cards are fixed at `500px` width with elevated `box-shadow` depth, `overflow: hidden` rounded headers, and `min-height: 100px` display containers (`.count`) so dynamic state updates never resize the display box.
* **Module-Scoped Headers:** Distinct header themes (`.box1` indigo for Counter, `.box3` forest green for Random Number) visually separate independent state domains.

---

## Tech Stack

| Dependency | Version | Purpose |
| :--- | :--- | :--- |
| `react` | `^19.3.1` | Core UI library & `useState` hook |
| `react-dom` | `^19.3.1` | Concurrent `createRoot` DOM rendering |
| `react-scripts` | `5.0.1` | Webpack bundling, Babel transpilation & dev server |
| `@testing-library/react` | `^16.3.3` | Component unit & DOM testing utilities |
| `web-vitals` | `^2.1.4` | Core Web Vitals performance metrics |

---

## Getting Started

### Prerequisites
* **Node.js** (LTS recommended) and **npm**

### Installation & Local Development

```bash
# 1. Navigate to the project root
cd utility-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server (http://localhost:3000)
npm start
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm start` | Launches the app in development mode with hot module reloading |
| `npm run build` | Bundles and minifies the app into `build/` for production |
| `npm test` | Runs the interactive Jest / React Testing Library test runner |
| `npm run eject` | Exposes underlying Webpack/Babel configuration *(irreversible)* |

---

## Future Enhancements

* Configurable `min` / `max` bounds for `<RandomNumber />`
* Step-size selector (`+1`, `+5`, `+10`) and keyboard shortcuts for `<Counter />`
* Unit tests covering boundary clamping and PRNG state updates
