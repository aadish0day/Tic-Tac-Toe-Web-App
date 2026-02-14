import { Board as BoardType } from '../utils/gameLogic';
import { Cell } from './Cell';

interface BoardProps {
  board: BoardType;
  onCellClick: (index: number) => void;
  winningCells: number[];
}

export function Board({ board, onCellClick, winningCells }: BoardProps) {
  return (
    <div className="grid grid-cols-3 gap-4 w-full max-w-md mx-auto p-4">
      {board.map((cell, index) => (
        <Cell
          key={index}
          value={cell}
          onClick={() => onCellClick(index)}
          isWinningCell={winningCells.includes(index)}
        />
      ))}
    </div>
  );
}
