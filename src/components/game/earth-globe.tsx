
"use client";

import React, { useMemo } from 'react';
import { cn } from '@/lib/utils';

interface EarthGlobeProps {
  health: number; // 0-100
  pollution: number; // 0-100
}

const EarthGlobe: React.FC<EarthGlobeProps> = ({ health, pollution }) => {
  const getHealthColor = useMemo(() => {
    const blue = Math.round(150 + (health / 100) * 105);
    const green = Math.round(100 + (health / 100) * 50);
    return `rgb(50, ${green}, ${blue})`;
  }, [health]);
  
  const landColor = useMemo(() => {
    const green = Math.round(50 + (health / 100) * 150);
    const brown = Math.round(100 - (health / 100) * 50);
    return `rgb(${brown}, ${green}, 50)`;
  }, [health]);

  const pollutionOpacity = useMemo(() => {
    return Math.min(pollution / 100, 0.6); // Cap at 60% opacity
  }, [pollution]);

  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg viewBox="-2 -2 104 104" className="w-full h-full">
        <defs>
          <clipPath id="globe-clip">
            <circle cx="50" cy="50" r="50" />
          </clipPath>
          <radialGradient id="globe-gradient" cx="30%" cy="30%" r="100%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.1" />
          </radialGradient>
        </defs>

        <circle cx="50" cy="50" r="50" fill={getHealthColor} />

        <g clipPath="url(#globe-clip)">
          <g className="animate-[spin_40s_linear_infinite]">
            {/* Continents */}
            <path d="M 40,20 C 35,15 25,15 20,20 C 10,25 5,35 5,45 C 5,55 10,65 20,70 C 25,72 30,70 35,65 L 40,60 L 45,65 C 50,70 55,70 60,65 L 65,60 L 70,65 C 75,70 80,70 85,65 C 90,60 95,50 95,40 C 95,30 90,20 80,15 C 70,10 60,10 50,15 L 40,20 Z" 
                  fill={landColor} opacity="0.8"/>
            <path d="M 120,45 C 115,40 105,40 100,45 C 90,50 85,60 85,70 C 85,80 90,90 100,95 C 105,97 110,95 115,90 L 120,85 Z" 
                  fill={landColor} opacity="0.8"/>
            <path d="M -20,45 C -15,40 -5,40 0,45 C 10,50 15,60 15,70 C 15,80 10,90 0,95 C -5,97 -10,95 -15,90 L -20,85 Z" 
                  fill={landColor} opacity="0.8"/>
             {/* Pollution Swirls */}
             <g opacity={pollutionOpacity} fill="rgb(139, 115, 85)">
                <path d="M 50,10 C 60,10 70,20 70,30 C 70,40 60,50 50,50 C 40,50 30,40 30,30 C 30,20 40,10 50,10 Z" transform="rotate(15 50 50)" opacity="0.5" />
                <path d="M 25,60 C 35,55 45,55 55,60 C 65,65 70,75 65,85 C 60,95 50,95 40,90 C 30,85 20,75 25,60 Z" transform="rotate(-30 50 50)" opacity="0.6" />
                <path d="M 80,70 C 90,75 95,85 90,95 C 85,105 75,105 65,100 C 55,95 50,85 55,75 C 60,65 70,65 80,70 Z" transform="rotate(45 50 50)" opacity="0.4" />
            </g>
          </g>
        </g>
        
        <circle cx="50" cy="50" r="50" fill="url(#globe-gradient)" />
        <circle cx="50" cy="50" r="50" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" fill="none" />
        
        <style jsx>{`
          @keyframes spin {
            from { transform: rotate(0deg) translateX(0px); }
            to { transform: rotate(360deg) translateX(0px); }
          }
          g {
            transform-origin: 50px 50px;
          }
        `}</style>
      </svg>
    </div>
  );
};

export default EarthGlobe;
