import React from 'react';
import { motion } from 'framer-motion';

export const FloatingBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#07070a]">
      {/* Background Gradient Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-[#07070a] to-purple-900/15" />
      
      {/* Animated Glowing Orbs */}
      <motion.div
        className="absolute -top-[10%] -left-[10%] h-[40vw] w-[40vw] rounded-full bg-blue-500/10 blur-[120px]"
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -50, 100, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-[40%] -right-[10%] h-[50vw] w-[50vw] rounded-full bg-purple-600/10 blur-[150px]"
        animate={{
          x: [0, -100, 50, 0],
          y: [0, 100, -80, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute -bottom-[10%] left-[20%] h-[35vw] w-[35vw] rounded-full bg-emerald-500/5 blur-[100px]"
        animate={{
          x: [0, 50, -50, 0],
          y: [0, -60, 40, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Grid overlay for depth */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black_70%)]" />
    </div>
  );
};
