# 📱 Minimal Mobile Counter App

A clean, mobile-first counter application built with vanilla HTML, CSS, and JavaScript. Designed with a modern dark UI, featuring a prominent increment button, a subtle decrement button, and satisfying micro-interactions.

![App Screenshot](screenshot.png) <!-- You can add an image later if you want! -->

## ✨ Features

- **Mobile-First Design:** Optimized for vertical phone screens, but looks great on desktop too.
- **Micro-interactions:** Smooth hover effects, press-down animations, and a subtle "pop" effect when the number changes.
- **Smart UI:** 
  - Large, easy-to-tap `+` button for primary actions.
  - Smaller, subtle `-` button for corrections.
  - Number turns **red** when it drops below zero.
- **Responsive Typography:** Uses CSS `clamp()` to ensure the counter number scales perfectly on any screen size.
- **Zero Dependencies:** Built entirely with native web technologies. No frameworks, no build tools, no npm installs required.

## 🛠️ Tech Stack

- **HTML5** (Semantic structure)
- **CSS3** (Flexbox, CSS Variables, Keyframe Animations, Gradients)
- **Vanilla JavaScript** (DOM manipulation, Event Listeners)

## 📂 Project Structure

```text
counter-app/
│
├── index.html      # The main HTML structure
├── style.css       # All styling, layout, and animations
├── script.js       # Counter logic and DOM updates
└── README.md       # You are here!