import { GameMode } from '../utils/gameLogic';
import { Users, Bot, Zap, RotateCcw } from 'lucide-react';

interface GameControlsProps {
  gameMode: GameMode;
  onModeChange: (mode: GameMode) => void;
  onRestart: () => void;
  currentPlayer: 'X' | 'O';
  gameStatus: string;
}

export function GameControls({
  gameMode,
  onModeChange,
  onRestart,
  currentPlayer,
  gameStatus,
}: GameControlsProps) {
  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-sm font-semibold text-gray-600 mb-3">Game Mode</h3>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => onModeChange('pvp')}
            className={`
              py-3 px-3 rounded-xl font-medium transition-all duration-200
              flex flex-col items-center gap-2
              ${
                gameMode === 'pvp'
                  ? 'bg-blue-600 text-white shadow-md scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }
            `}
          >
            <Users size={20} />
            <span className="text-xs">2 Player</span>
          </button>
          <button
            onClick={() => onModeChange('ai-easy')}
            className={`
              py-3 px-3 rounded-xl font-medium transition-all duration-200
              flex flex-col items-center gap-2
              ${
                gameMode === 'ai-easy'
                  ? 'bg-green-600 text-white shadow-md scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }
            `}
          >
            <Bot size={20} />
            <span className="text-xs">Easy AI</span>
          </button>
          <button
            onClick={() => onModeChange('ai-hard')}
            className={`
              py-3 px-3 rounded-xl font-medium transition-all duration-200
              flex flex-col items-center gap-2
              ${
                gameMode === 'ai-hard'
                  ? 'bg-rose-600 text-white shadow-md scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }
            `}
          >
            <Zap size={20} />
            <span className="text-xs">Hard AI</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-1">Status</p>
            <p className="text-lg font-bold text-gray-900">{gameStatus}</p>
          </div>
          <button
            onClick={onRestart}
            className="
              bg-gradient-to-r from-blue-600 to-blue-700
              hover:from-blue-700 hover:to-blue-800
              text-white font-semibold py-3 px-6 rounded-xl
              transition-all duration-200
              flex items-center gap-2 shadow-md hover:shadow-lg
              hover:scale-105
            "
          >
            <RotateCcw size={20} />
            New Game
          </button>
        </div>
      </div>
    </div>
  );
}
