# EasyCook Recipe Finder

## Overview

EasyCook is a recipe discovery web application that helps users find recipes based on ingredients they have at home. The app allows users to input their available ingredients and displays matching recipes with a match percentage, showing how many of the recipe's required ingredients the user already has. Users can filter and sort recipes, view detailed cooking instructions, and quickly explore what they can cook with their pantry items.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, built using Vite as the build tool and development server.

**Routing**: Uses Wouter for lightweight client-side routing. The application has a simple two-page structure (Home and NotFound).

**State Management**: 
- React Query (@tanstack/react-query) for server state management and API data fetching
- Local React state (useState) for UI state like selected ingredients, filters, and modal visibility
- No global state management library (Redux/Zustand) - state is kept local to components

**UI Component Library**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling. The design follows a food-focused aesthetic inspired by Tasty, HelloFresh, and Yummly, with vibrant imagery and clean interfaces.

**Styling System**:
- Tailwind CSS with custom configuration
- CSS variables for theming (supports light/dark modes)
- Custom design tokens defined in index.css
- Typography uses Inter for UI and Playfair Display for recipe titles
- Color palette emphasizes vibrant tomato red primary and fresh herb green secondary colors

**Key Features**:
- Ingredient input with autocomplete suggestions from common ingredients
- Recipe matching algorithm that calculates percentage match based on available ingredients
- Filter system for dietary preferences (Vegetarian, Vegan, Gluten-Free, Dairy-Free)
- Sort functionality (by match percentage, cooking time, or name)
- Recipe detail modal with full instructions and ingredient checklist
- Theme toggle for dark/light mode

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**API Design**: RESTful API with JSON responses.

**Available Endpoints**:
- `GET /api/recipes` - Fetch all recipes
- `GET /api/recipes/:id` - Fetch single recipe by ID

**Data Storage**: Currently uses in-memory storage (MemStorage class) with hardcoded recipe data. The storage interface (IStorage) is abstracted to allow future database integration.

**Development Setup**: Custom Vite middleware integration for hot module replacement during development, with separate production build configuration.

**Server-Side Rendering**: None - this is a client-side rendered SPA.

### Data Models

**Recipe Schema** (defined in shared/schema.ts):
- id: UUID (generated)
- name: string
- description: string
- ingredients: array of strings
- instructions: array of strings
- cookingTime: integer (minutes)
- servings: integer
- imageUrl: string (path to image)
- category: string

The schema is defined using Drizzle ORM with PostgreSQL table definitions, though the current implementation uses in-memory storage. Zod validation schemas are created using drizzle-zod for type-safe validation.

### Project Structure

**Monorepo Layout**:
- `/client` - React frontend application
  - `/src/components` - Reusable UI components
  - `/src/pages` - Page components
  - `/src/hooks` - Custom React hooks
  - `/src/lib` - Utility functions
- `/server` - Express backend
  - `index.ts` - Server entry point
  - `routes.ts` - API route definitions
  - `storage.ts` - Data storage abstraction
  - `vite.ts` - Vite development server integration
- `/shared` - Code shared between client and server
  - `schema.ts` - Database schema and type definitions

**Build Process**:
- Frontend: Vite builds to `dist/public`
- Backend: esbuild bundles server code to `dist/index.js`
- TypeScript compilation without emit for type checking

## External Dependencies

### Core Dependencies

**Frontend**:
- React 18 with React DOM for UI rendering
- Wouter for lightweight client-side routing
- @tanstack/react-query for server state management and caching
- Tailwind CSS for utility-first styling
- shadcn/ui component library (Radix UI primitives)
- Lucide React for iconography

**Backend**:
- Express.js for HTTP server
- tsx for TypeScript execution in development
- esbuild for production bundling

**Database & ORM** (configured but not actively used):
- Drizzle ORM for database queries and migrations
- @neondatabase/serverless for PostgreSQL connection
- drizzle-zod for schema validation
- PostgreSQL as the target database (DATABASE_URL environment variable required)

**Development Tools**:
- Vite for development server and build tooling
- TypeScript for type safety
- @replit/vite-plugin-runtime-error-modal for better error display
- @replit/vite-plugin-cartographer and dev-banner for Replit integration

### Third-Party Services

**Fonts**: Google Fonts (Inter, Playfair Display, DM Sans, Architects Daughter, Fira Code, Geist Mono) loaded via CDN in index.html.

**Assets**: Local image assets stored in `/attached_assets` directory for hero backgrounds and recipe images.

### Environment Configuration

Required environment variable:
- `DATABASE_URL` - PostgreSQL connection string (currently not used by in-memory storage but required by drizzle.config.ts)

The application is configured to work in Replit environment with special Replit-specific Vite plugins enabled during development.