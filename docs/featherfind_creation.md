# FeatherFind Creation Document

Plan of Record for FeatherFind development.

## Game Identity

- **Game Name:** FeatherFind
- **Repo Slug:** featherfind
- **Storage Prefix:** `featherfind:`
- **Display Title:** FeatherFind
- **Short ID:** featherfind
- **Domain Type:** utility/app

---

## Stage 1: MVP

### Phase 1: Project Setup

- [x] Initialize Vite + React + TypeScript project
- [x] Install dependencies (react-router-dom, mapbox-gl, vitest)
- [x] Set up LinkittyDo theme (linkittydoTheme.ts, global.css)
- [x] Create type definitions (sighting.ts, user.ts)
- [x] Implement authentication module
  - [x] authApi.ts - API client for CopilotSdk.Api
  - [x] AuthContext.tsx - React context for auth state
  - [x] ProtectedRoute.tsx - Route guard component
  - [x] LoginScreen.tsx - Themed login form
  - [x] RegisterScreen.tsx - Themed registration form
  - [x] AuthScreens.module.css - Styles for auth screens
- [x] Configure environment variables (.env, .env.example)

### Phase 2: Core Map & Sighting Features

- [x] Create MapView component with Mapbox GL JS
- [x] Implement right-click context menu for adding sightings
- [x] Build SightingModal form (bird name, location, date)
- [x] Create storage utilities (storage.ts)
- [x] Create useSightings hook for state management
- [x] Display sightings as custom markers on the map
- [x] Add popup display for marker clicks

### Phase 3: Search & Navigation

- [x] Create search utilities (search.ts)
- [x] Build SearchPanel component
- [x] Implement partial text matching on name and location
- [x] Display search results list
- [x] Implement zoom-to-sighting with flyTo animation
- [x] Show popup after zoom animation

### Phase 4: Polish & Documentation

- [x] Create App routes and entry point
- [x] Configure Vitest for testing
- [x] Write tests for search utilities
- [x] Write tests for storage utilities
- [x] Create README.md
- [x] Create theme.md documentation
- [x] Create this creation document

---

## Notes & Decisions

### Rendering Approach
- **DOM/React** for all UI components
- **Mapbox GL JS** handles its own WebGL canvas for the map
- No custom Canvas rendering needed

### State Management
- **AuthContext** for authentication state (required)
- **useSightings hook** for sighting data + localStorage sync
- Simple local state for UI (modals, search panel, context menu)

### Persistence
- All sightings stored in localStorage
- Keys prefixed with `featherfind:`
- User-specific storage: `featherfind:sightings:{userId}`

### Authentication
- Using CopilotSdk.Api for login/register
- X-User-Id header sent on authenticated requests
- Session validated on app load via /api/users/me

### Dependencies Added
- `mapbox-gl` - Interactive map rendering
- `@types/mapbox-gl` - TypeScript types for Mapbox
- `react-router-dom` - Client-side routing
- `vitest` - Unit testing framework
- `@testing-library/react` - React component testing
- `@testing-library/jest-dom` - Jest DOM matchers
- `jsdom` - DOM simulation for tests

---

## Future Stages (Not Implemented)

### Stage 2: Feature Expansion
- Edit/delete existing sightings
- Filter by date range
- Bird species autocomplete suggestions
- Export sightings to JSON/CSV
- Sighting photos (base64 stored)

### Stage 3: Extensibility & Polish
- Accessibility improvements (keyboard nav, screen reader)
- Offline support with service worker
- Statistics dashboard (most spotted birds, heat maps)
- Share sighting locations via URL
