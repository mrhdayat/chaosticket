# Chaos Ticket Vortex | Godly UX Archetype

Welcome to **Chaos Ticket Vortex**. This repository contains a high-end, premium web application built conceptually as a ticket-selling and curation platform for underground, brutalist-style events. It boasts an *Awwwards / Godly.website* tier visual language defined by extreme contrast, deep glassmorphism, fluid physics-based micro-interactions, and maximalist experimental typography.

## The Objective
To escape mundane "SaaS minimal" frameworks and deploy raw, sensory-driven design engineered for the 2026 web standard. 

---

## 📸 Interactive System Tour

### Phase 1: Landing Sequence (Parallax & SplitText Staggers)
The hero section implements a cinematic stagger system leveraging **Framer Motion Variants** layered on top of a dynamic deep-parallax acid blob background. The custom magnetic cursor binds to interactable zones across the grid.

![Home Page](public/screenshots/home.png)

### Phase 2: System Archive (Portfolios)
The Portfolios grid utilizes layered `staggerChildren` and hover-state physical scaling to imitate sorting through a restricted file archive.

![Portfolios Page](public/screenshots/portfolios.png)

### Phase 3: Dimensional Curation (Parallax Scroll)
A gallery showcasing heavy UI glass filters, neon typography strokes, and true GSAP inner-viewport parallax—translating the embedded imagery in real-time as the user scrolls to simulate physical depth.

![Curation Page](public/screenshots/curation.png)

### Phase 4: Tactical Override (Booking Terminal)
A skeuomorphic system override terminal heavily stylized as a brutalist reservation form. Intercepts raw user interaction, relying purely on Framer Motion layout states.

![Bookings Page](public/screenshots/bookings.png)

### Phase 5: Dynamic Drag Engine (Profile Workspace)
Instead of static lists, the User Profile deploys a kinetic grid of interactive `.glass-panel` tickets. Using `framer-motion`'s `drag` physics bound precisely via constrained element hooks, users can manipulate items on top of one another freely.

![Profile Page](public/screenshots/profile.png)

---

## 🛠 Tech Stack Core
- **Framework:** [Next.js 16 (Turbopack + App Router)](https://nextjs.org/)
- **Core Orchestration:** React 19.x Client Components
- **Animation Physics:** [Framer Motion 12](https://www.framer.com/motion/) (Springs, Layout, Drag Bounds)
- **Scroll Hijacking & Scrollytelling:** [GSAP 3.14 (ScrollTrigger)](https://gsap.com/) & [Lenis Smooth Scroll](https://lenis.darkroom.engineering/)
- **Styling:** Tailwind CSS V4 + Vanilla CSS Variable Orchestration (Glassmorphism & Dystopian Noise Layering)

## ⚡️ Standout Mechanics
1. **The Floating Pill Navbar**: Utilizing `framer-motion` layout constraints, an edge-to-edge menu morphs dynamically on-scroll into a dense, translucent, high-blur navigation pill without rendering lag or state snapping.
2. **Magnetic Cursor Architecture**: Uses raw coordinate tracking bounded against global interactable nodes to transform standard pointing devices into physical elastic bodies mapping to the DOM tree shape.
3. **Staggered DOM Revelations**: Avoiding standard opacity fades, sections slice into the viewport utilizing precise CSS `clip-path` masks coordinated alongside staggered y-axis translations.

## 🚀 Local Deployment

To run this visual system locally:

```bash
# 1. Install Dependencies
npm install

# 2. Fire up Turbopack
npm run dev
```

Visit `http://localhost:3000` to dive into the vortex. Ensure global OS settings allow for rich animations to experience the physics at 60fps.

---
*Created and refined recursively via LLM orchestration. Designed for absolute impact.*
