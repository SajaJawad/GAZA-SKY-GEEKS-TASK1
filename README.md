# Rick and Morty App

A React + TypeScript application that displays characters from the Rick and Morty universe using the [Rick and Morty API](https://rickandmortyapi.com/).

## Features

- **Characters Page**: Browse and search through all Rick and Morty characters
- **Search Functionality**: Search characters by name in real-time
- **Character Details Page**: View detailed information about each character including:
  - Character image
  - Basic information (status, species, gender, origin, location)
  - List of all episodes where the character appeared

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TanStack Query (React Query)** - Server state management and data fetching
- **React Router** - Client-side routing
- **Axios** - HTTP client for API requests

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── CharacterCard.tsx
│   ├── SearchInput.tsx
│   └── EpisodeList.tsx
├── pages/              # Page components
│   ├── CharactersPage.tsx
│   └── CharacterDetailsPage.tsx
├── services/           # API service layer
│   └── api.ts
├── hooks/              # Custom React hooks
│   └── useCharacters.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions
│   └── constants.ts
├── App.tsx
├── main.tsx
└── queryClient.ts
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd rick-and-morty-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## API Usage

This application uses the [Rick and Morty API](https://rickandmortyapi.com/documentation/). The API is free to use and doesn't require authentication.

### Endpoints Used

- `GET /api/character` - Get all characters (with pagination and search)
- `GET /api/character/:id` - Get a specific character by ID
- `GET /api/episode/:ids` - Get episodes by IDs (comma-separated)

## Code Architecture

### State Management

- **TanStack Query**: Handles all server state (characters, episodes) with automatic caching, refetching, and error handling
- **React useState**: Manages local UI state (search input, pagination)

### API Service Layer

All API calls are centralized in `src/services/api.ts` with proper TypeScript typing and error handling.

### Custom Hooks

Custom hooks in `src/hooks/useCharacters.ts` encapsulate TanStack Query logic:
- `useCharacters(page, name)` - Fetch paginated characters with optional search
- `useCharacter(id)` - Fetch a single character by ID
- `useEpisodes(episodeUrls)` - Fetch episodes from character episode URLs

### Type Safety

All API responses are fully typed with TypeScript interfaces defined in `src/types/index.ts`.

## Development

The project uses:
- **ESLint** for code linting
- **TypeScript strict mode** for type checking
- **React Query Devtools** (in development) for debugging queries

## License

This project is created for educational purposes.

