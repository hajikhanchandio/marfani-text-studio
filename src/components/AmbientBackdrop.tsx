import React from 'react';

const PARTICLES = [
  { left: '8%', top: '18%', size: 2, delay: '0s', color: '#22D3EE' },
  { left: '16%', top: '62%', size: 3, delay: '1.5s', color: '#A78BFA' },
  { left: '26%', top: '28%', size: 2, delay: '3s', color: '#60A5FA' },
  { left: '42%', top: '12%', size: 2.5, delay: '0.8s', color: '#C4B5FD' },
  { left: '58%', top: '72%', size: 2, delay: '2.2s', color: '#22D3EE' },
  { left: '72%', top: '20%', size: 3, delay: '1.2s', color: '#60A5FA' },
  { left: '84%', top: '56%', size: 2.5, delay: '2.8s', color: '#A78BFA' },
  { left: '92%', top: '24%', size: 2, delay: '0.4s', color: '#22D3EE' },
  { left: '34%', top: '82%', size: 2, delay: '3.6s', color: '#818CF8' },
  { left: '66%', top: '44%', size: 2, delay: '1.9s', color: '#67E8F9' },
];

export function AmbientBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05060C]" aria-hidden="true">
      <div className="absolute inset-0 hero-radial-mesh animate-aura-pulse" />
      <div className="absolute inset-0 studio-grid-bg opacity-70" />
      <div className="absolute inset-x-0 top-0 h-[560px] bg-gradient-to-b from-transparent via-transparent to-[#05060C]/70" />

      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="absolute rounded-full opacity-45 animate-float-drift"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            boxShadow: `0 0 10px 1px ${p.color}`,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}
