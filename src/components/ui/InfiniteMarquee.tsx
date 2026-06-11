import React from 'react';
import { motion } from 'framer-motion';

interface InfiniteMarqueeProps {
  text: string;
  speed?: number;
  direction?: 1 | -1;
  className?: string;
  outline?: boolean;
}

export const InfiniteMarquee: React.FC<InfiniteMarqueeProps> = ({ 
  text, 
  speed = 20, 
  direction = 1, 
  className = '',
  outline = false
}) => {
  return (
    <div className={`relative flex overflow-hidden ${className}`}>
      <motion.div
        className={`whitespace-nowrap flex gap-8 ${outline ? 'text-outline' : 'text-white'}`}
        animate={{
          x: direction === 1 ? [0, -1035] : [-1035, 0],
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: speed,
        }}
      >
        {/* Repeat enough times to fill screen without jumping */}
        {[...Array(6)].map((_, i) => (
          <span key={i} className="block">{text}</span>
        ))}
      </motion.div>
    </div>
  );
};
