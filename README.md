# ⭕ Tic-Tac-Toe Pro

[![React](https://img.shields.io/badge/React-18.3-blue?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A modern, feature-rich Tic-Tac-Toe web application built with React and TypeScript. Challenge yourself against an unbeatable AI or play with a friend in this sleek, responsive version of the classic game.

![Project Preview](https://via.placeholder.com/1200x600?text=Tic-Tac-Toe+Pro+Preview)

## ✨ Features

- **🤖 Advanced AI System:**
  - **Easy Mode:** Random moves for a casual experience.
  - **Hard Mode:** Powered by the **Minimax Algorithm**—mathematically impossible to beat!
- **👥 Local Multiplayer:** Play with a friend on the same device.
- **📈 Score Persistence:** Track wins, losses, and draws across sessions using LocalStorage.
- **✨ Polished UX:**
  - Dynamic winning combination highlighting.
  - Responsive design for all screen sizes.
  - Smooth animations and real-time game status updates.
- **🎨 Modern Design:** Clean aesthetic using Tailwind CSS and Lucide React icons.

## 🛠️ Tech Stack

- **Frontend:** React 18, TypeScript
- **Styling:** Tailwind CSS, Lucide React (Icons)
- **Algorithm:** Minimax (for Unbeatable AI)
- **Build Tool:** Vite
- **Deployment:** Docker & Nginx (Production ready)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Docker](https://www.docker.com/) (Optional)

### Local Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/Tic-Tac-Toe-Web-App.git
   cd Tic-Tac-Toe-Web-App
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

### 🐳 Running with Docker

Spin up a production-ready containerized version:

```bash
docker-compose up -d --build
```
The application will be accessible at [http://localhost:3000](http://localhost:3000).

## 📁 Project Structure

```text
Tic-Tac-Toe-Web-App/
├── src/
│   ├── components/       # UI Components (Board, Cell, GameControls)
│   ├── utils/            # Game logic & AI (Minimax algorithm)
│   ├── App.tsx           # Main game state management
│   ├── index.css         # Styling & Tailwind setup
│   └── main.tsx          # Entry point
├── Dockerfile            # Multi-stage production build
├── docker-compose.yml    # Docker orchestration
└── tailwind.config.js    # UI styling configuration
```

## 🛠️ Scripts

- `npm run dev`: Launch development server.
- `npm run build`: Generate production-ready assets.
- `npm run lint`: Static analysis for code quality.
- `npm run typecheck`: Run TypeScript compiler validation.

## 🤝 Contributing

Love the game? Contributions are welcome! 

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❌ and ⭕ by [Your Name/Organization]
