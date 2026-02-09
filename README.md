# FeatherFind

🐦 **FeatherFind** is a browser-based bird sighting tracker that allows birdwatchers to log their observations on an interactive map. Right-click anywhere on the map to add a sighting with bird name, location description, and date. All sightings are stored locally in your browser, and a powerful search feature enables finding birds by partial name or location match.

## Features

- 🗺️ **Interactive Map** - Powered by Mapbox GL JS with a beautiful outdoor-themed style
- 📍 **Add Sightings** - Right-click anywhere on the map to log a new bird sighting
- 🔍 **Search & Find** - Search sightings by bird name or location with partial text matching
- 📌 **Zoom to Sighting** - Click a search result to fly to that location on the map
- 💾 **Local Storage** - All data is saved in your browser, per user
- 🎨 **LinkittyDo Theme** - Beautiful mid-century retro aesthetic

## Prerequisites

- **Node.js 18+**
- **Mapbox Access Token** - Get a free token at [mapbox.com](https://mapbox.com/)
- **CopilotSdk.Api** - Running at the configured URL for authentication

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/philiv99/featherfind.git
cd featherfind
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and set your Mapbox token:

```env
VITE_AUTH_API_URL=http://localhost:5139
VITE_MAPBOX_TOKEN=your_mapbox_token_here
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Authentication

FeatherFind requires user authentication before you can use the app. The authentication is provided by the **CopilotSdk.Api** backend.

### Setting up CopilotSdk.Api

1. Ensure CopilotSdk.Api is running at the URL configured in `VITE_AUTH_API_URL`
2. Add the app's origin to the CORS policy:
   - For local development: `http://localhost:5173`
   - For production: your deployed domain

### User Roles

| Role | Capabilities |
|------|--------------|
| Player | Can use all app features |
| Creator | All Player abilities (expansion potential) |
| Admin | Full access including future admin features |

## How to Use

1. **Log in or create an account** at the login screen
2. **Browse the map** - Pan and zoom to explore
3. **Add a sighting** - Right-click anywhere on the map and select "Add Bird Sighting"
4. **Fill in details** - Enter the bird name, location description, and date
5. **View sightings** - Click on any bird marker 🐦 to see details
6. **Search sightings** - Click the 🔍 button to open the search panel
7. **Find a bird** - Type a bird name or location to filter results
8. **Zoom to sighting** - Click any search result to fly to that location

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm test` | Run tests in watch mode |
| `npm run test:run` | Run tests once |
| `npm run lint` | Run ESLint |

## Project Structure

```
featherfind/
├── src/
│   ├── app/          # App shell and routing
│   ├── auth/         # Authentication (API, context, screens)
│   ├── components/   # UI components (Map, Modal, Search)
│   ├── hooks/        # Custom React hooks
│   ├── theme/        # LinkittyDo theme and styles
│   ├── types/        # TypeScript type definitions
│   ├── utils/        # Utility functions (storage, search)
│   └── main.tsx      # Entry point
├── tests/            # Unit tests
├── docs/             # Documentation
└── public/           # Static assets
```

## Theme

FeatherFind uses the **LinkittyDo** design system:

- **Colors**: Cream (#FDEC92), Mint (#A9EAD2), Ink (#161813), Pop (#FB2B57)
- **Fonts**: Bungee (headlines), Nunito (body)
- **Style**: Mid-century retro with bold borders, soft shadows, and chunky UI elements

See [docs/theme.md](docs/theme.md) for full theme documentation.

## Game Identity

- **Game Name:** FeatherFind
- **Repo Slug:** featherfind
- **Storage Prefix:** `featherfind:`
- **Display Title:** FeatherFind
- **Domain Type:** utility/app

## License

MIT
