import React from 'react';
import HexBoard from './HexBoard';
import GameUI from './GameUI';
import { useHexLogic } from '../hooks/useHexLogic';

import { useState } from 'react';

const HexGame: React.FC = () => {
  const { board, currentPlayer, winner, gameState, setGameState, playMove, resetGame, scores } = useHexLogic();
  const [shake, setShake] = useState(false);

  const handlePlayMove = (q: number, r: number) => {
    playMove(q, r);
    setShake(true);
    setTimeout(() => setShake(false), 400);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 p-4">
      {gameState === 'menu' && (
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-bold tracking-tighter">HEX</h1>
          <button onClick={() => setGameState('playing')} className="px-8 py-3 bg-white text-black font-bold rounded-full">Play</button>
        </div>
      )}
      {gameState === 'playing' && (
        <>
          <div className="flex justify-between w-full max-w-lg">
            <div>Red: {scores.red}</div>
            <div>Blue: {scores.blue}</div>
          </div>
          <GameUI currentPlayer={currentPlayer} winner={winner} onReset={resetGame} />
          <HexBoard board={board} onCellClick={handlePlayMove} winner={winner} shake={shake} />
          <button onClick={() => setGameState('menu')} className="text-sm underline">Menu</button>
        </>
      )}
    </div>
  );
};

export default HexGame;
