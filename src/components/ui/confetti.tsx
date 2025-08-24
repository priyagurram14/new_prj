"use client";

import React, { useEffect, useState } from 'react';

const colors = ["#90AFC5", "#55425A", "#A4D4B4", "#F4B860", "#E47A83"];

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  opacity: number;
  rotation: number;
  vr: number;
}

export function Confetti() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles: Particle[] = [];
    if (typeof window !== 'undefined') {
      const { innerWidth, innerHeight } = window;
      for (let i = 0; i < 100; i++) {
        newParticles.push({
          id: Math.random(),
          x: innerWidth / 2,
          y: innerHeight / 2,
          vx: (Math.random() - 0.5) * 20,
          vy: Math.random() * -30 - 10,
          size: Math.random() * 10 + 5,
          color: colors[Math.floor(Math.random() * colors.length)],
          opacity: 1,
          rotation: Math.random() * 360,
          vr: (Math.random() - 0.5) * 20,
        });
      }
      setParticles(newParticles);
    }
  }, []);

  useEffect(() => {
    let animationFrameId: number;

    const update = () => {
      setParticles(prevParticles => {
        const updated = prevParticles
          .map(p => {
            const newParticle = { ...p };
            newParticle.vy += 0.8; // gravity
            newParticle.vx *= 0.98; // air resistance
            newParticle.x += newParticle.vx;
            newParticle.y += newParticle.vy;
            newParticle.opacity -= 0.01;
            newParticle.rotation += newParticle.vr;
            return newParticle;
          })
          .filter(p => p.opacity > 0);

        if (updated.length === 0) {
          cancelAnimationFrame(animationFrameId);
        }
        return updated;
      });

      animationFrameId = requestAnimationFrame(update);
    };

    animationFrameId = requestAnimationFrame(update);

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  if (typeof window === 'undefined') return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 9999 }}>
      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.x}px`,
            top: `${p.y}px`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            opacity: p.opacity,
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
}
