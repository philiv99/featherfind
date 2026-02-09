# FeatherFind Development Guidelines

This document provides additional context for GitHub Copilot and developers working on this project.

## Project Overview

**FeatherFind** is a browser-based bird sighting tracker built with React, TypeScript, and Mapbox GL JS. Users can log bird observations on an interactive map, search their sightings, and zoom to specific locations.

## Architecture

### Frontend-Only (with Auth Exception)

- No custom backend APIs
- All game data stored in localStorage
- **Only exception**: CopilotSdk.Api for authentication

### Key Directories

- `src/app/` - Routing and app shell
- `src/auth/` - Authentication (MANDATORY)
- `src/components/` - Main UI components
- `src/hooks/` - Custom React hooks
- `src/theme/` - LinkittyDo styling
- `src/types/` - TypeScript definitions
- `src/utils/` - Utility functions

## Coding Patterns

### State Management
- Use `useAuth()` for authentication state
- Use `useSightings()` for sighting data
- Prefer local component state for UI concerns

### Storage
- All localStorage keys MUST be prefixed with `featherfind:`
- User data: `featherfind:user`, `featherfind:userId`
- Sightings: `featherfind:sightings:{userId}`

### Authentication
- All routes except `/login` and `/register` require auth
- Use `<ProtectedRoute>` wrapper
- Include `X-User-Id` header on API calls

### Styling
- Use CSS Modules for component styles
- Reference CSS variables from `global.css`
- Follow LinkittyDo theme (see `docs/theme.md`)

## Testing

- Unit tests in `tests/` directory
- Use Vitest + Testing Library
- Test pure logic functions (search, storage)
- Test auth flows

## Environment Variables

Required in `.env`:
- `VITE_AUTH_API_URL` - CopilotSdk.Api URL
- `VITE_MAPBOX_TOKEN` - Mapbox access token

## Commit Convention

Use conventional commits:
- `feat:` - New features
- `fix:` - Bug fixes
- `test:` - Test additions/changes
- `docs:` - Documentation
- `refactor:` - Code refactoring
- `chore:` - Maintenance tasks
