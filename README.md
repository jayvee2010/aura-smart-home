# 🌌 AURA · Intelligent Spatial Home OS

Aura is a next-generation 3D spatial home operating system built using **React**, **Vite**, **Three.js**, and **React Three Fiber**. It provides a fully interactive 3D digital twin of a 1 BHK smart home layout, letting users control devices and monitor security zones in real-time.

---

## 🚀 Key Features

* **3D Spatial Digital Twin**: An interactive 3D model of a 1 BHK apartment, complete with custom-designed rooms (Living Room, Bedroom, Kitchen, Bath, WC, and Balcony).
* **Smart Device Controls**: Control connected devices directly within the 3D space:
  * 📺 **Television**: Click to toggle the screen with emissive light maps.
  * 🌀 **Ceiling Fan**: Dynamic rotation animation when turned on.
  * 💡 **Light Fixtures**: Realistic point light illumination per room.
  * 🧺 **Washing Machine**: Interactive controls and status lights.
  * 🎛️ **Wall Switches**: Clickable toggles aligned flat against the walls.
* **Intelligent Camera Transitions**: Smoothly pan, focus, and snap onto specific rooms, then release controls back to the user for free exploration (OrbitControls pan/zoom/orbit).
* **Spatial Security System**:
  * 🚪 **Front Door Simulation**: Real-time door status (smooth rotation when open/close).
  * 🚨 **Security Beacon**: Emissive hazard indicators that activate during risk escalation.
  * 🟢 **PIR Motion Zones**: Active green transparent scanning grids showing live motion sensor states.

---

## 🛠️ Tech Stack

* **Frontend Framework**: React 19 (Hooks & Refs state machine)
* **3D Engine**: Three.js & `@react-three/fiber`
* **3D Helpers**: `@react-three/drei` (OrbitControls, Environment, Text)
* **Build Tool**: Vite & Rolldown
* **Linter**: ESLint (Clean configuration with no warnings/errors)

---

## 📐 3D Layout Blueprint (1 BHK)

The spatial design maps a standard 1 BHK layout onto a coordinate system:
* **Bedroom** (Top-Left): Cozy bedroom with a double bed, TV, and light switch.
* **Living & Dining** (Right): Large lounge with a sofa set, coffee table, dining table, ceiling fan, and primary entrance.
* **Kitchen** (Bottom-Middle): Countertop, stove, sink, and ambient kitchen lighting.
* **Bath & WC** (Bottom-Left): Fully separated bathroom and restroom blocks.
* **Balcony** (Top-Right): Open balcony featuring a washing machine.

---

## 💻 Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* `npm` or `yarn`

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/jayvee2010/aura-smart-home.git
   cd aura-smart-home
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```
   Open the displayed URL (usually `http://localhost:5173` or similar) in your browser.

---

## 📋 Available Commands

* `npm run dev`: Starts the Vite local development server.
* `npm run build`: Compiles the React + Three.js application into highly optimized production assets.
* `npm run lint`: Performs lint checks and ensures complete code style consistency.

---

## 🛡️ License

Distributed under the MIT License.
