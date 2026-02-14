import { useState, useEffect } from 'react';
import { Board } from './components/Board';
import { GameControls } from './components/GameControls';
import {
  Board as BoardType,
  Player,
  GameMode,
  checkWinner,
  isBoardFull,
  getRandomMove,
  getBestMove,
  WINNING_COMBINATIONS,
} from './utils/gameLogic';
import { Trophy } from 'lucide-react';

function App() {
  const [board, setBoard] = useState<BoardType>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<'X' | 'O'>('X');
  const [gameMode, setGameMode] = useState<GameMode>('pvp');
  const [winner, setWinner] = useState<Player>(null);
  const [winningCells, setWinningCells] = useState<number[]>([]);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });

  useEffect(() => {
    const savedScores = localStorage.getItem('tictactoe-scores');
    if (savedScores) {
      setScores(JSON.parse(savedScores));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('tictactoe-scores', JSON.stringify(scores));
  }, [scores]);

  useEffect(() => {
    if (winner || isBoardFull(board)) return;

    if (currentPlayer === 'O' && gameMode !== 'pvp') {
      const timer = setTimeout(() => {
        makeAIMove();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentPlayer, gameMode, winner, board]);

  const makeAIMove = () => {
    const move = gameMode === 'ai-hard' ? getBestMove(board) : getRandomMove(board);
    if (move !== -1) {
      handleCellClick(move);
    }
  };

  const handleCellClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
      setScores((prev) => ({ ...prev, [gameWinner]: prev[gameWinner] + 1 }));

      const winningCombo = WINNING_COMBINATIONS.find((combo) =>
        combo.every((i) => newBoard[i] === gameWinner)
      );
      if (winningCombo) setWinningCells(winningCombo);
    } else if (isBoardFull(newBoard)) {
      setWinner('draw' as Player);
      setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  const handleRestart = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setWinningCells([]);
  };

  const handleModeChange = (mode: GameMode) => {
    setGameMode(mode);
    handleRestart();
  };

  const getGameStatus = () => {
    if (winner === 'draw') return "It's a Draw!";
    if (winner) return `Player ${winner} Wins!`;
    if (gameMode === 'pvp') return `Player ${currentPlayer}'s Turn`;
    return currentPlayer === 'X' ? "Your Turn" : "AI Thinking...";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-rose-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Trophy className="text-yellow-500" size={40} />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-rose-600 bg-clip-text text-transparent">
              Tic-Tac-Toe
            </h1>
            <Trophy className="text-yellow-500" size={40} />
          </div>
          <p className="text-gray-600 text-lg">Challenge yourself or play with friends</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex justify-around text-center">
            <div className="flex-1">
              <p className="text-sm text-gray-600 mb-1">Player X</p>
              <p className="text-3xl font-bold text-blue-600">{scores.X}</p>
            </div>
            <div className="flex-1 border-x border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Draws</p>
              <p className="text-3xl font-bold text-gray-600">{scores.draws}</p>
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600 mb-1">Player O</p>
              <p className="text-3xl font-bold text-rose-600">{scores.O}</p>
            </div>
          </div>
        </div>

        <Board board={board} onCellClick={handleCellClick} winningCells={winningCells} />

        <GameControls
          gameMode={gameMode}
          onModeChange={handleModeChange}
          onRestart={handleRestart}
          currentPlayer={currentPlayer}
          gameStatus={getGameStatus()}
        />
      </div>
    </div>
  );
}

export default App;
