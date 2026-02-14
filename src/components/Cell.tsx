import { Player } from '../utils/gameLogic';
import { X, Circle } from 'lucide-react';

interface CellProps {
  value: Player;
  onClick: () => void;
  isWinningCell: boolean;
}

export function Cell({ value, onClick, isWinningCell }: CellProps) {
  return (
    <button
      onClick={onClick}
      className={`
        aspect-square bg-white rounded-xl shadow-md
        flex items-center justify-center
        transition-all duration-300 ease-out
        hover:shadow-xl hover:scale-105
        ${value ? 'cursor-default' : 'cursor-pointer hover:bg-gray-50'}
        ${isWinningCell ? 'bg-green-100 ring-4 ring-green-400' : ''}
      `}
      disabled={value !== null}
    >
      {value === 'X' && (
        <X
          size={64}
          className={`text-blue-600 animate-scale-in ${
            isWinningCell ? 'text-green-700' : ''
          }`}
          strokeWidth={3}
        />
      )}
      {value === 'O' && (
        <Circle
          size={64}
          className={`text-rose-600 animate-scale-in ${
            isWinningCell ? 'text-green-700' : ''
          }`}
          strokeWidth={3}
        />
      )}
    </button>
  );
}
