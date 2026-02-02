# Agroture Panel Front-end

Welcome to the Agroture Panel Front-end project! This repository contains the
front-end code for the Agroture panel, a modern and professional dashboard
application designed to manage agricultural operations and monitor real-time
data efficiently.

## Table of Contents

- [Introduction](#introduction)
- [Technologies Used](#technologies-used)
- [Installation](#installation)
- [Usage](#usage)
- [Scripts](#scripts)
- [Project Structure](#project-structure)
- [Per-Route Structure (App Router)](#per-route-structure-app-router)
- [Contributing](#contributing)

## Introduction

The Agroture Panel Front-end provides a user-friendly and responsive interface
for managing agricultural tasks, monitoring crop performance, weather
conditions, equipment usage, and more. It is designed for farmers and
agricultural businesses.

## Technologies Used

<p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=html,css,javascript,typescript,next,react,tailwindcss,bun,git,github" />
  </a>
</p>

## Installation

To get a local copy of the project up and running, follow these steps:

### Install Bun

If you don't have Bun installed, follow the instructions
[here](https://bun.sh/docs/installation).

### Clone the repository

```bash
git clone https://github.com/agroture/panel-frontend.git
cd panel-frontend
```

### Install dependencies

```bash
bun install
```

## Usage

To start the development server, you can specify a port:

```bash
PORT=3000 bun run dev
# or
bun run dev 3000
```

The app will be available at `http://localhost:3000` (or your specified port).

## Scripts

- **Start Development Server:**  
  `bun run dev [port]`

- **Build for Production:**  
  `bun run build`

- **Check Code Formatting:**  
  `bun run format:check`

- **Fix Code Formatting:**  
  `bun run format:fix`

## Project Structure

The project uses the **Next.js App Router** structure for the `/src` directory.
Here’s an overview:

```
/
├── public/
│   ├── Img/         # Images (webp, png, etc.)
│   ├── fonts/
│   │   ├── fa/      # Persian fonts
│   │   ├── en/      # Latin fonts
│   │   └── mono/    # Monospaced fonts
│   ├── logo/        # Brand logos and related assets
│   └── svg/
│       └── weather/ # Weather-related SVGs
├── serviceWorker/   # Service worker config
├── src/
│   ├── app/         # App Router entrypoint (routes, layouts, etc.)
│   │   ├── (route folders)
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/  # Shared, reusable components
│   ├── features/    # Feature-specific modules
│   ├── ui/          # UI building blocks (atomic components)
│   ├── config/      # App-wide configuration
│   ├── hooks/       # Custom React hooks
│   ├── lib/         # Utility functions based on external packages
│   ├── locales/     # i18n translation files
│   ├── shared/      # Shared types, Zod schemas, enums
│   ├── styles/      # CSS and styling files
│   └── utils/       # General utility functions
└── ...
```

## Per-Route Structure (App Router)

Each route in the `src/app` directory follows a modular structure for
maintainability and scalability.  
**Example for `/src/app/example-route`:**

```
/src/app/example-route/
│
├── modules/
│   ├── components/
│   │   ├── index.tsx                # Barrel file for cleaner imports
│   │   ├── ExampleRouteMainView.tsx # Main view component for this route
│   │   └── ...other components
│   ├── generics/
│   │   ├── index.ts                 # Barrel file
│   │   ├── types.ts                 # All types shared within this route
│   │   ├── schema.ts                # Zod schemas for API/services
│   │   └── constants.ts             # Route-specific constants
│   ├── services/
│   │   ├── index.ts                 # Barrel file
│   │   └── ...api call files
│   ├── utils/
│   │   ├── index.ts                 # Barrel file
│   │   └── ...utility functions
│   └── hooks/
│       ├── index.ts                 # Barrel file
│       └── ...custom hooks
│
├── page.tsx                         # Route entry point
├── layout.tsx                       # (Optional) Route-specific layout
└── README.md                        # Route-specific documentation
```

**Notes:**

- All subfolders in the `modules` folder are optional. If a route does not
  require, for example, hooks or services, those folders can be omitted.
- The `components` folder should contain a barrel file (`index.tsx`) and a main
  view component named with the route prefix (e.g., `ToolsMainView.tsx`).
- The `generics` folder holds all types, Zod schemas, and constants specific to
  the route.
- The `services` folder is for API calls related to the route.
- The `utils` folder is for utility functions used only in this route.
- The `hooks` folder is for custom React hooks used only in this route.
- Each route should have its own `README.md` explaining the folder structure,
  best practices, maintenance tips, feature examples, and a summary of the
  route.

## Localization

This project supports localization for multiple languages using JSON files
located in the `/messages` directory.

### How It Works

- The `/messages` folder contains language files, e.g.:
  - `en.json` for English
  - `fa.json` for Persian

- Each route has a top-level key in these JSON files.  
  For example, for the `home` route:

  ```json
  // en.json
  {
    "home": {
      "navbar": {
        "title": "Home",
        "profile": "Profile"
      },
      "main": {
        "welcome": "Welcome to Agroture Panel",
        "description": "Manage your farm efficiently."
      }
    },
    ...
  }
  ```

- Each route key contains two main sections:
  - `"navbar"`: All translations related to the route's navigation bar.
  - `"main"`: All translations related to the main content of the route.

### Adding or Updating Localizations

1. Open the relevant language file in `/messages` (e.g., `en.json` or
   `fa.json`).
2. Add a new top-level key for your route if it doesn't exist.
3. Inside your route key, add `"navbar"` and `"main"` objects with the necessary
   translation keys and values.
4. Keep the structure consistent across all language files.

**Example for a new route called `tools`:**

```json
// en.json
{
  "tools": {
    "navbar": {
      "title": "Tools"
    },
    "main": {
      "header": "Manage Your Tools",
      "addButton": "Add Tool"
    }
  }
}
```

```json
// fa.json
{
  "tools": {
    "navbar": {
      "title": "ابزارها"
    },
    "main": {
      "header": "مدیریت ابزارها",
      "addButton": "افزودن ابزار"
    }
  }
}
```

**Best Practices:**

- Always update both `en.json` and `fa.json` (or any other language files) to
  keep translations in sync.
- Use clear, descriptive keys for all text.
- Keep the structure (`navbar` and `main`) consistent for every route.

## Contributing

Contributions are what make the open-source community such a fantastic place to
learn, inspire, and create. Any contributions you make are greatly appreciated.

### Git Commit Conventions

We use [Conventional Commits](https://www.conventionalcommits.org/) for clarity
and consistency:

- `feat`: New features
- `fix`: Bug fixes
- `patch`: Small, non-critical fixes
- `style`: Code formatting/styling
- `refactor`: Code restructuring without behavior change
- `cleanup`: Remove redundant code
- `perf`: Performance improvements
- `dependency`: Dependency updates
- `release`: Release tagging
- `build`: Build process/config changes
- `chore`: Maintenance tasks

---

### To contribute:

1. Fork the project.
2. Create your feature branch: `git checkout -b feature/AmazingFeature`
3. **Just commit your changes:**  
   Formatting and linting are handled automatically by
   [Husky](https://typicode.github.io/husky/) pre-commit hooks, so you do not
   need to run formatting or linting manually.
4. Push to the branch: `git push origin feature/AmazingFeature`
5. Open a pull request.

## Pre-commit Hooks

This project uses [Husky](https://typicode.github.io/husky/) to automatically
run formatting and linting on every commit.  
**You do not need to manually run formatting or linting scripts before
committing.**  
If your commit fails, please review and fix the reported issues, then recommit.

## License

Distributed under the MIT License. See `LICENSE` for more information.
