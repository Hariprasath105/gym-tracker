import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverGlow?: boolean;
  delay?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className,
  hoverGlow = true,
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay, ease: 'easeOut' }}
      whileHover={hoverGlow ? { 
        y: -5,
        borderColor: 'rgba(255, 255, 255, 0.18)',
        boxShadow: '0 12px 40px rgba(59, 130, 246, 0.15)'
      } : undefined}
      className={cn(
        'glass-panel rounded-2xl p-6 relative overflow-hidden transition-colors duration-300',
        className
      )}
    >
      {/* Soft inner glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
      {children}
    </motion.div>
  );
};
