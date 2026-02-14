# Tic-Tac-Toe Web App

This is a classic Tic-Tac-Toe game built with React, TypeScript, and Tailwind CSS. It's a simple, clean, and responsive web application that allows you to play against another player or an AI.

## Features

- **Player vs Player (PvP):** Play against a friend on the same device.
- **Player vs AI:** Play against an AI with two difficulty levels:
  - **Easy:** The AI makes random moves.
  - **Hard:** The AI uses the minimax algorithm to make the best possible move.
- **Score Tracking:** The game keeps track of the scores for Player X, Player O, and draws. The scores are saved in the browser's local storage.
- **Responsive Design:** The game is playable on all screen sizes, from mobile phones to desktops.
- **Clean UI:** The game has a clean and modern user interface, built with Tailwind CSS.

## Tech Stack

- **Frontend:**
  - [React](https://react.dev/)
  - [TypeScript](https://www.typescriptlang.org/)
  - [Tailwind CSS](https://tailwindcss.com/)
- **Build Tool:**
  - [Vite](https://vitejs.dev/)
- **Containerization:**
  - [Docker](https://www.docker.com/)
  - [Nginx](https://www.nginx.com/) (for serving the production build)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en) (v20 or higher)
- [npm](https://www.npmjs.com/)
- [Docker](https://www.docker.com/) (optional, for running the containerized version)

### Installation and Running

1. **Clone the repository:**

   ```bash
   git clone https://github.com/Aadish-star/Tic-Tac-Toe-Web-App.git
   cd tic-tac-toe-web-app
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5173`.

### Building for Production

To create a production build, run:

```bash
npm run build
```

The optimized and minified files will be generated in the `dist` directory.

### Running with Docker

You can also run the application using Docker.

1. **Build the Docker image:**

   ```bash
   docker-compose build
   ```

2. **Run the Docker container:**

   ```bash
   docker-compose up -d
   ```

   The application will be available at `http://localhost:3000`.

## Project Structure

```
/
├── .dockerignore
├── .gitignore
├── docker-compose.yml
├── Dockerfile
├── eslint.config.js
├── index.html
├── nginx.conf
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── vite-env.d.ts
    ├── components/
    │   ├── Board.tsx
    │   ├── Cell.tsx
    │   └── GameControls.tsx
    └── utils/
        └── gameLogic.ts
```

- **`src/`:** Contains the main source code for the application.
- **`src/components/`:** Contains the React components used in the application.
- **`src/utils/`:** Contains the game logic, including the minimax algorithm for the AI.
- **`public/`:** Contains the static assets for the application.
- **`Dockerfile` and `docker-compose.yml`:** Used for containerizing the application.
- **`nginx.conf`:** Nginx configuration for serving the production build.
- **`vite.config.ts`:** Vite configuration file.
- **`tailwind.config.js` and `postcss.config.js`:** Tailwind CSS configuration files.
- **`tsconfig.json`:** TypeScript configuration file.
- **`.eslintrc.cjs`:** ESLint configuration file.

---

This project was bootstrapped with [Vite](https://vitejs.dev/).

## Acknowledgement

This project was created with the assistance of Gemini.
