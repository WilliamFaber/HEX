import { useState, useEffect } from 'react';
// @ts-ignore
import confetti from 'canvas-confetti';

export type Player = 'red' | 'blue';

export const BOARD_SIZE = 11;

export type Cell = {
  q: number;
  r: number;
  player: Player | null;
};

export const useHexLogic = () => {
  const [board, setBoard] = useState<Cell[]>(
    Array.from({ length: BOARD_SIZE }, (_, r) => 
      Array.from({ length: BOARD_SIZE }, (_, q) => ({ q, r, player: null }))
    ).flat()
  );
  const [currentPlayer, setCurrentPlayer] = useState<Player>('red');
  const [winner, setWinner] = useState<Player | null>(null);
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'paused'>('menu');
  const [scores, setScores] = useState({ red: 0, blue: 0 });

  useEffect(() => {
    const saved = localStorage.getItem('hex-scores');
    if (saved) setScores(JSON.parse(saved));
  }, []);

  const getCell = (q: number, r: number) => board.find(c => c.q === q && c.r === r);

  const getNeighbors = (q: number, r: number) => {
    const directions = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
    return directions.map(([dq, dr]) => getCell(q + dq, r + dr)).filter(Boolean) as Cell[];
  };

  const checkWin = (player: Player) => {
    const visited = new Set<string>();
    const queue: Cell[] = [];
    if (player === 'red') {
      board.filter(c => c.r === 0 && c.player === 'red').forEach(c => {
        queue.push(c);
        visited.add(`${c.q},${c.r}`);
      });
    } else {
      board.filter(c => c.q === 0 && c.player === 'blue').forEach(c => {
        queue.push(c);
        visited.add(`${c.q},${c.r}`);
      });
    }
    while (queue.length > 0) {
      const cell = queue.shift()!;
      if (player === 'red' && cell.r === BOARD_SIZE - 1) return true;
      if (player === 'blue' && cell.q === BOARD_SIZE - 1) return true;
      getNeighbors(cell.q, cell.r).forEach(neighbor => {
        if (neighbor.player === player && !visited.has(`${neighbor.q},${neighbor.r}`)) {
          visited.add(`${neighbor.q},${neighbor.r}`);
          queue.push(neighbor);
        }
      });
    }
    return false;
  };

  const playMove = (q: number, r: number) => {
    if (gameState !== 'playing' || getCell(q, r)?.player) return;
    const newBoard = board.map(cell => 
      cell.q === q && cell.r === r ? { ...cell, player: currentPlayer } : cell
    );
    setBoard(newBoard);
    if (checkWin(currentPlayer)) {
      setWinner(currentPlayer);
      const newScores = { ...scores, [currentPlayer]: scores[currentPlayer] + 1 };
      setScores(newScores);
      localStorage.setItem('hex-scores', JSON.stringify(newScores));
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    } else {
      setCurrentPlayer(currentPlayer === 'red' ? 'blue' : 'red');
    }
  };

  const resetGame = () => {
    setBoard(board.map(c => ({ ...c, player: null })));
    setCurrentPlayer('red');
    setWinner(null);
    setGameState('playing');
  };

  return { board, currentPlayer, winner, gameState, setGameState, playMove, resetGame, scores };
};
