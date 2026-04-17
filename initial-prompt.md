Role: You are a Senior Frontend Game Architect specializing in WebGL-based Grand Strategy Games (GSGs).
Context: We are building a web-based clone of Supremacy 1914. The backend will be Spring Boot be created later, but we are starting Frontend-First. Just for context this is the strategy for the backend:
    API Layer (Spring Boot)
      authentication
      receives player actions
      validates + stores events
      returns snapshots
    Real-Time Gateway
      manages WebSocket connections
      pushes updates to players
    Event Layer
      central entry point for all actions
      decouples API from game logic
    Game Engine Workers
      heart of the system
      deterministic simulation via ticks
    Data Layer
      Postgres → truth
      Redis → speed + messaging

Tech Stack for the front end: React (Vite), PixiJS (Rendering), CSS Modules (for UI/HUD), Zustand (State Management), and pixi-viewport.

Objective: Create a comprehensive implementation plan and initial project scaffolding for a performant, interactive game map with a clean, modular UI.

1. Architectural Strategy
The Hybrid Approach: Use React for the "HUD Layer" (menus, resource bars, sidebars) and PixiJS for the "World Layer" (provinces, units, movement).

Decoupled State: Use Zustand to store game state (e.g., selectedProvinceId, playerResources). Both the React UI and the PixiJS engine must subscribe to this store.

Styling Strategy: Use CSS Modules exclusively for React components. No global CSS pollution. No Tailwind. Create a central variables.css for game tokens (UI colors, border-radius, font-weights).

2. Implementation Phases
Phase 1: The Canvas Foundation. Setup the Vite environment, PixiJS Application, and a pixi-viewport that supports zooming, panning, and boundaries.

Phase 2: The Map Layer. Define a MapManager class. Implement a method to render a mock array of provinces (polygons) with basic "hover" and "click" interactivity. It must be adaptable to different maps.

Phase 3: The React-to-Canvas Bridge. Create a Zustand store. Show how clicking a province in the PixiJS canvas updates the React state to display a "Province Detail Drawer" styled with CSS Modules.

Phase 4: Global Game Theme. Set up a theme-based CSS variable system for a consistent "Strategy Game" look (dark tones, metallic accents).

3. Constraints
Clean Code: Do NOT use Tailwind. All component styles must be in dedicated .module.css files.

Performance: All map rendering must happen on the GPU via PixiJS. Do not use the DOM for game entities.

Coordinate System: Establish a virtual coordinate system (e.g., 2000x1000 units) so positions remain consistent across screen sizes.

4. Immediate Tasks
Generate the Folder Structure (separating engine/ for PixiJS and components/ for React).

Provide the code for GameCanvas.tsx (the React wrapper for Pixi).

Provide a mockMapData.ts generator that creates 20-30 random polygons for provinces.

Provide the Zustand useGameStore.ts setup.

Create a HUD.tsx component and a corresponding HUD.module.css to demonstrate the styling approach.


