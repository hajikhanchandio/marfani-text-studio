import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

export function TiltCard({ children, className = '' }: TiltCardProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, active: false });

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [4.5, -4.5]), { stiffness: 260, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-4.5, 4.5]), { stiffness: 260, damping: 24 });

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
    setGlowPos({ x: x * 100, y: y * 100, active: true });
  };

  const handleLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    setGlowPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={prefersReduced ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      className={`group relative rounded-2xl p-[1px] transition-shadow duration-300 ${className}`}
    >
      {/* Animated cursor-tracked luminous border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(320px circle at ${glowPos.x}% ${glowPos.y}%, rgba(34,211,238,0.65), rgba(124,58,237,0.45) 45%, transparent 72%)`,
        }}
      />
      <div className="pointer-events-none absolute inset-0 rounded-2xl border border-slate-400/15 group-hover:border-transparent transition-colors" />

      {/* Inner glass surface */}
      <div className="relative flex h-full flex-col rounded-[15px] bg-[#0A0F1E]/90 backdrop-blur-xl overflow-hidden">
        {/* Soft inner spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(280px circle at ${glowPos.x}% ${glowPos.y}%, rgba(124,58,237,0.12), transparent 68%)`,
          }}
        />
        <div className="relative z-10 flex h-full flex-col">{children}</div>
      </div>
    </motion.div>
  );
}
