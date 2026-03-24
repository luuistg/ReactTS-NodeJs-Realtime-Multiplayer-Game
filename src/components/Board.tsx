import React from 'react';
import { Cell as CellType, Position } from '../types';

interface BoardProps {
  board: CellType[];
  selectedPosition: Position;
  onCellClick: (index: number) => void;
}

const Board: React.FC<BoardProps> = ({ board, selectedPosition, onCellClick }) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {board.map((cell, idx) => (
        <button
          key={idx}
          className="w-28 h-28 bg-white rounded-xl flex items-center justify-center shadow-lg transition hover:scale-105"
          onClick={() => onCellClick(idx)}
          disabled={cell !== null}
        >
          {cell === 'X' && (
            <span className="text-blue-600 text-6xl font-extrabold select-none">X</span>
          )}
          {cell === 'O' && (
            <span className="text-red-500 text-6xl font-extrabold select-none">O</span>
          )}
        </button>
      ))}
    </div>
  );
};

export default Board;