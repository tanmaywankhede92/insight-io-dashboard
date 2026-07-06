# Insight.IO Dashboard

A robotics operations dashboard built for the ERIC Robotics Full Stack Developer assignment. The dashboard provides real-time telemetry monitoring, camera feed visualization, 3D point cloud rendering, alert management, and system status overview in a single responsive interface.

---

## Candidate Information

- **Full Name:** Tanmay Wankhede
- **Contact Number:** 9372425968
- **Email ID:** tanmaywankhede018@gmail.com
- **GitHub Username:** tanmaywankhede92

---

## Assignment Overview

This project recreates the Insight.IO dashboard concept provided by ERIC Robotics. The focus is on modular architecture, maintainable code, responsive layout, and production-quality frontend engineering. The frontend is built with React and backed by a Node.js Express server, with mock data enabled by default so the dashboard runs without a physical robot or ROS connection.

---

## Features

- Responsive dashboard layout (desktop, tablet, mobile)
- Live camera feed with canvas HUD overlays (FPS, resolution, recording indicator)
- 3D point cloud viewer with orbit controls and color mapping
- Telemetry sidebar with battery, speed, temperature, and signal cards
- Real-time alert panel with severity filtering and auto-dismiss
- Telemetry charts (CPU, memory, signal strength)
- Connection status bar with timestamps
- Dark theme with light/dark toggle
- Mock telemetry generator and alert simulator
- Zustand state management with batched updates and persist middleware
- Error boundaries, loading skeletons, and empty states throughout
- Keyboard-navigable controls with focus-visible indicators

---

## Tech Stack

**Frontend**

- React 18
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- Material UI (icons, tooltips, buttons)
- Zustand (state management)
- React Three Fiber + Drei + Three.js (3D point cloud)
- Framer Motion (animations)
- Recharts (telemetry charts)
- Axios (HTTP client)

**Backend**

- Node.js
- Express.js

---

## Project Structure

```
frontend/
  src/
    components/    # Reusable UI components (layout, feedback, buttons)
    features/      # Feature modules (camera, map, alerts, charts)
    hooks/         # Custom React hooks
    store/         # Zustand store slices and middleware
    services/      # API client, WebSocket service, mock adapter
    utils/         # RingBuffer, classNames, formatters
    config/        # Constants, theme provider
    shared/        # Constants shared across features
    styles/        # Global CSS, animations
    lib/           # Re-exported library modules
backend/
  src/
    routes/
    controllers/
    services/
public/
README.md
```

---

## Live Demo

- **Frontend:** [https://insight-io-dashboard.netlify.app](https://insight-io-dashboard.netlify.app)
- **Backend:** [https://insight-io-dashboard.onrender.com](https://insight-io-dashboard.onrender.com)
- **Repository:** [https://github.com/tanmaywankhede92/insight-io-dashboard](https://github.com/tanmaywankhede92/insight-io-dashboard)

---

## Installation

**Frontend**

```bash
git clone https://github.com/tanmaywankhede92/insight-io-dashboard.git
cd frontend
npm install
npm run dev
```

The frontend starts on `http://localhost:5173` (or the next available port).

**Backend**

```bash
cd backend
npm install
npm run dev
```

The backend starts on `http://localhost:3001` (configured in `.env`).

---

## Running the Project

Start both servers in separate terminals. The frontend runs on port 5173 and proxies API requests to the backend on port 3001.

Mock data is generated automatically when `VITE_MOCK_ENABLED=true` (default). The dashboard will populate with simulated telemetry, alerts, and point cloud data without any robot or ROS connection. To disable mock mode, set `VITE_MOCK_ENABLED=false` in `frontend/.env`.

---

## Camera Feed

The dashboard displays a mock camera feed using a looped MP4 video with a canvas-based HUD overlay (grid, scan line, particles, crosshair brackets, timestamp). The video URL is configured as a constant in `VideoPlayer.jsx` and can be swapped for a real camera stream or ROS integration when available.

---

## 3D Point Cloud

The map panel renders a procedurally generated point cloud using Three.js via React Three Fiber. The scene includes orbit controls with damping, auto-rotation, a configurable grid, and color modes (height / intensity). Point density and size are adjustable from the control bar. The data is generated client-side; a real implementation would load `.pcd` files or subscribe to a ROS point cloud topic.

---

## Design Decisions

- **React** — Component-based architecture keeps the UI modular and testable. Each feature (camera, map, alerts, charts) is self-contained with its own components, hooks, and index.
- **Zustand** — Lightweight state management with minimal boilerplate. Slices are composed into a single store with batched updates and localStorage persistence for theme and layout preferences.
- **Tailwind CSS** — Utility-first approach keeps styles close to the markup and avoids context-switching between CSS files. The custom theme config matches the dark industrial design spec.
- **Three.js / React Three Fiber** — Necessary for 3D point cloud rendering. Using R3F keeps the Three.js scene declarative and composable within React's lifecycle.
- **Framer Motion** — Used sparingly for sidebar collapse, mobile drawer animation, and alert entrance transitions. The `AnimatePresence` wrapper handles exit animations cleanly.
- **Material UI** — Used only for icon buttons and tooltips where building from scratch would add unnecessary complexity. Custom Button and Badge components cover the rest.
- **Modular folder structure** — Features are isolated by domain, not by technical role. This makes it easy to add, remove, or modify features without touching unrelated code.

---

## Responsiveness

The dashboard is designed desktop-first with three layout tiers:

- **Desktop (≥1024px):** Full 12-column grid with sidebar expanded. Camera and map occupy the left two-thirds; alerts and charts fit below.
- **Tablet (640–1023px):** Sidebar collapses into a drawer. Camera and map sit side by side; alerts and charts stack below.
- **Mobile (<640px):** All panels stack vertically. The sidebar becomes a slide-in overlay triggered by a hamburger button in the header.

The layout prevents page-level scrolling on desktop — only individual panels scroll when their content overflows.

---

## Future Improvements

- Live ROS integration via WebSocket bridge
- WebRTC-based camera streaming for low-latency video
- User authentication and session management
- Historical telemetry data playback and export
- Drag-and-drop panel rearrangement
- Multi-robot monitoring with workspace switching
- Keyboard shortcuts for common actions
- Unit and integration test coverage

---

## Screenshots

*Dashboard Overview — insert screenshot here*

*Camera Feed with HUD Overlay — insert screenshot here*

*3D Point Cloud Viewer — insert screenshot here*

*Alerts Panel — insert screenshot here*

*Telemetry Charts — insert screenshot here*

---

## Demo Video

*Demo video link —  https://drive.google.com/file/d/1NsVYurd76r20R4Dy-LnQzuhjxcGRhx31/view?usp=sharing*

---

## Notes

This project was developed as part of the ERIC Robotics Full Stack Developer hiring assignment. The codebase reflects work done over a limited timeframe and is intended to demonstrate frontend architecture decisions, component design, and attention to detail rather than production-readiness for deployment.
