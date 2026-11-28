# Rohan Panda — Personal Portfolio Website

A responsive, interactive personal portfolio website built with **pure HTML, CSS, and vanilla JavaScript** (no frameworks, no build tools, and no external JavaScript libraries) for the **CodeBreakers Full Stack Development Cohort** at Government College of Engineering, Kalahandi.

## File Structure

- `index.html` — Semantic HTML5 markup for all sections.
- `style.css` — Mobile-first CSS styling, CSS variables for light/dark themes, gradients, glassmorphism cards, and responsive layouts.
- `script.js` — All interactive logic using clean, commented vanilla JavaScript.
- `README.md` — Project overview, setup instructions, and code explanation.

## Features

1. **Sticky Navbar & Mobile Hamburger Menu**: Smooth-scrolling navigation links and an accessible hamburger menu for mobile screens (from `320px` up).
2. **Hero Section**: Greeting with initials avatar (`RP`), floating background shapes, a `"Contact me"` button, and a **typewriter effect** cycling through `"Aspiring Full Stack Developer"`, `"CSE Student"`, `"Hackathon Participant"`, and `"Badminton Player"`.
3. **About Section**: Friendly bio highlighting B.Tech CSE at Government College of Engineering, Kalahandi, the CodeBreakers cohort, and playing badminton.
4. **Skills Section**: Grouped into **Languages** (C, Python, Java), **Backend** (Node.js), and **Core** (DSA), with progress bars that animate when scrolled into view.
5. **Projects Section**: Cards with hover effects for **CodeQuiz**, **TypeRush**, and a **"Your next project"** placeholder.
6. **Achievements Section**: Animated counters and timeline cards for state-level and national-level hackathon participation.
7. **Fun Fact (Badminton Rally)**: An interactive shuttlecock button that bounces and counts your rally streak.
8. **Contact Section**: Clickable phone and email links plus a contact form with client-side validation (name, email format, and message length), inline error messages, and a success message.
9. **Theme Toggle & Accessibility**: Light/dark mode toggle saved in `localStorage` (with `try/catch` and `prefers-color-scheme` fallback), custom scroll progress bar, keyboard focus states, and `prefers-reduced-motion` support.

## How to Run

1. Open the project folder (`rohan-panda-portfolio`).
2. Before publishing, replace `[YOUR YEAR]`, `[YOUR EMAIL]`, and `[YOUR LINK]` in `index.html` with your real details.
3. Double-click `index.html` to open it in any web browser, **or** run a local static server from this folder:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## How the Code Works (Quick Guide)

- **HTML (`index.html`)**: Uses semantic tags (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`) and ARIA attributes (`aria-label`, `aria-expanded`, `aria-live`) so screen readers and keyboards can navigate easily.
- **CSS (`style.css`)**:
  - `:root` defines color variables for light mode, and `[data-theme="dark"]` overrides them for dark mode.
  - Layouts start single-column for mobile (`320px+`) and switch to multi-column CSS Grid/Flexbox at `@media (min-width: 768px)`.
  - `@media (prefers-reduced-motion: reduce)` disables animations for users who prefer reduced motion.
- **JavaScript (`script.js`)**:
  - **Theme Toggle (`initThemeToggle`)**: Checks `localStorage` inside a `try/catch` block, falls back to `window.matchMedia('(prefers-color-scheme: dark)')`, and toggles `data-theme` on `<html>`.
  - **Typewriter (`initTypewriter`)**: Uses `setTimeout` to add and remove characters one by one from an array of roles.
  - **Scroll Animations (`initScrollAnimations`)**: Uses `IntersectionObserver` to watch when `.fade-in` elements, `.skill-item` bars, and `.counter-number` counters enter the viewport, then triggers their animations once and unobserves them.
  - **Form Validation (`initContactForm`)**: Prevents default form submission, validates name length (`>= 2`), email regex, and message length (`>= 10`), updates inline error text with `textContent`, and shows a confirmation message when valid.
