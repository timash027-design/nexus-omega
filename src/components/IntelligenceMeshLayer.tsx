import React from 'react';
import { motion } from 'motion/react';

export default function IntelligenceMeshLayer() {
  const nodes = Array.from({ length: 40 });
  return (
    <div className="absolute inset-0 pointer-events-none opacity-40">
      <svg className="w-full h-full">
        <defs>
          <linearGradient id="meshGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        {nodes.map((_, i) => (
          <motion.circle
            key={i}
            cx={Math.random() * 1000}
            cy={Math.random() * 1000}
            r={1.5}
            fill="#00f0ff"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0], y: [0, -50] }}
            transition={{ duration: 4, repeat: Infinity, delay: i * 0.1 }}
          />
        ))}
      </svg>
    </div>
  );
}
