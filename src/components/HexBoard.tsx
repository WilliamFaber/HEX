import React from 'react';
import { motion } from 'framer-motion';
import { Cell, Player } from '../hooks/useHexLogic';

interface HexBoardProps {
  board: Cell[];
  onCellClick: (q: number, r: number) => void;
  winner: Player | null;
  shake?: boolean;
}

const HexBoard: React.FC<HexBoardProps> = ({ board, onCellClick, winner, shake }) => {
  // Hexagons are arranged in a rhombus. 
  // To make them look like a board, we need to offset the rows.
  // Row i has an offset of i * (hexWidth / 2)
  
  return (
    <motion.div 
      className="relative flex flex-col items-center justify-center p-4"
      animate={shake ? { x: [-5, 5, -5, 5, 0] } : {}}
      transition={{ duration: 0.4 }}
    >
      <div className="relative" style={{ width: '600px', height: '500px' }}>
        {board.map((cell) => {
          const hexSize = 25;
          const x = (cell.q + cell.r / 2) * (hexSize * 1.732) + 100;
          const y = cell.r * (hexSize * 1.5) + 50;

          return (
            <motion.div
              key={`${cell.q}-${cell.r}`}
              className={`absolute cursor-pointer flex items-center justify-center`}
              style={{
                width: hexSize * 2,
                height: hexSize * 2,
                left: x,
                top: y,
                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                backgroundColor: cell.player === 'red' ? '#ef4444' : cell.player === 'blue' ? '#3b82f6' : '#27272a',
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => !winner && onCellClick(cell.q, cell.r)}
            />
          );
        })}
      </div>
    </motion.div>
  );
};

export default HexBoard;
