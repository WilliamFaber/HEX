import React from 'react';
import { Player } from '../hooks/useHexLogic';

interface GameUIProps {
  currentPlayer: Player;
  winner: Player | null;
  onReset: () => void;
}

const GameUI: React.FC<GameUIProps> = ({ currentPlayer, winner, onReset }) => {
  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-zinc-900 rounded-xl shadow-lg border border-zinc-800">
      {winner ? (
        <h2 className="text-3xl font-bold text-yellow-500">{winner.toUpperCase()} WINS!</h2>
      ) : (
        <h2 className="text-2xl font-semibold">
          Current Turn: <span className={currentPlayer === 'red' ? 'text-red-500' : 'text-blue-500'}>{currentPlayer.toUpperCase()}</span>
        </h2>
      )}
      <button 
        onClick={onReset}
        className="px-6 py-2 bg-zinc-700 hover:bg-zinc-600 rounded-lg font-medium transition-colors"
      >
        {winner ? 'Play Again' : 'Reset Game'}
      </button>
    </div>
  );
};

export default GameUI;
