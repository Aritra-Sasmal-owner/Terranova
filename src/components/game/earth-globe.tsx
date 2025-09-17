
"use client";

import React, { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { Building2, Frown, Smile } from 'lucide-react';
import Image from 'next/image';

interface EarthGlobeProps {
  health: number; // 0-100
  pollution: number; // 0-100
  population: number; // raw number
  happiness: number; // 0-100
}

const EarthGlobe: React.FC<EarthGlobeProps> = ({ health, pollution, population, happiness }) => {
  const pollutionOpacity = useMemo(() => {
    return Math.min(pollution / 100, 0.7);
  }, [pollution]);

  const cityColor = useMemo(() => {
      if (happiness > 70) return 'hsl(48, 96%, 53%)'; // Vibrant Yellow
      if (happiness < 30) return 'hsl(0, 72%, 51%)'; // Angry Red
      return 'hsl(30, 5%, 75%)'; // Neutral Grey
  }, [happiness]);
  
  const EmotionIcon = useMemo(() => {
    if (happiness > 70) return Smile;
    if (happiness < 30) return Frown;
    return null;
  }, [happiness]);

  const populationDots = useMemo(() => {
    const dots = [];
    const numDots = Math.min(Math.floor(population / 1000), 8); // Max 8 cities
    const locations = [
        { x: 45, y: 35 }, { x: 60, y: 55 }, { x: 30, y: 60 }, { x: 75, y: 40 },
        { x: 55, y: 25 }, { x: 20, y: 40 }, { x: 80, y: 65 }, { x: 40, y: 75 }
    ];
    for (let i = 0; i < numDots; i++) {
        dots.push(locations[i]);
    }
    return dots;
  }, [population]);

  const healthOverlayColor = useMemo(() => {
    const hue = (health / 100) * 120; // 0 = red, 120 = green
    const lightness = 40 + (health / 100) * 20; // Brighter when healthier
    return `hsla(${hue}, 80%, ${lightness}%, 0.3)`;
  }, [health]);


  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative w-full h-full aspect-square rounded-full overflow-hidden shadow-2xl bg-blue-900">
         <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
            <defs>
              <clipPath id="globe-clip-svg">
                <circle cx="50" cy="50" r="50" />
              </clipPath>
              <radialGradient id="globe-gradient" cx="30%" cy="30%" r="100%">
                <stop offset="0%" stopColor="#fff" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#000" stopOpacity="0.1" />
              </radialGradient>
               <filter id="smog-blur" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" />
              </filter>
            </defs>
    
            <g clipPath="url(#globe-clip-svg)">
                {/* Continents */}
                <g className="animate-[spin_40s_linear_infinite]" fill="green" opacity="0.8">
                    <path d="M 50,10 C 65,12 80,25 75,40 C 70,55 55,60 45,55 C 35,50 25,35 30,20 C 35,15 45,8 50,10 Z" />
                    <path d="M 20,60 C 35,50 50,55 60,65 C 70,75 75,85 65,95 C 55,105 40,100 30,90 C 20,80 10,70 20,60 Z" />
                    <path d="M 85,70 C 95,75 105,85 100,95 C 95,105 80,110 70,100 C 60,90 65,80 75,75 C 80,70 85,70 85,70 Z" />
                    <path d="M 5,20 C 15,15 30,20 35,30 C 40,40 30,50 20,55 C 10,60 0,50 5,35 C 7,25 5,20 5,20 Z" />
                </g>

                <rect width="100" height="100" fill={healthOverlayColor} />

              <g className="animate-[spin_40s_linear_infinite]">
                {/* Population centers */}
                <g>
                    {populationDots.map((dot, i) => (
                       <g key={i} transform={`translate(${dot.x - 2}, ${dot.y - 2})`}>
                         <Building2 width="4" height="4" fill={cityColor} stroke="#000" strokeWidth="0.5" />
                         {EmotionIcon && (
                            <EmotionIcon 
                                width="3" 
                                height="3" 
                                transform="translate(2, -3)" 
                                color={happiness > 70 ? 'yellow' : 'red'}
                                strokeWidth="1.5"
                            />
                         )}
                       </g>
                    ))}
                </g>
                
                {/* Pollution Swirls */}
                 <g opacity={pollutionOpacity} fill="rgb(101, 87, 66)" filter="url(#smog-blur)">
                    <path d="M 50,10 C 65,12 80,25 75,40 C 70,55 55,60 45,55 C 35,50 25,35 30,20 C 35,15 45,8 50,10 Z" transform="rotate(15 50 50)" opacity="0.5" />
                    <path d="M 20,60 C 35,50 50,55 60,65 C 70,75 75,85 65,95 C 55,105 40,100 30,90 C 20,80 10,70 20,60 Z" transform="rotate(-30 50 50)" opacity="0.6" />
                    <path d="M 85,70 C 95,75 105,85 100,95 C 95,105 80,110 70,100 C 60,90 65,80 75,75 C 80,70 85,70 85,70 Z" transform="rotate(45 50 50)" opacity="0.4" />
                    <path d="M 5,20 C 15,15 30,20 35,30 C 40,40 30,50 20,55 C 10,60 0,50 5,35 C 7,25 5,20 5,20 Z" transform="rotate(60 50 50)" opacity="0.55" />
                </g>
              </g>
            </g>
            
            <circle cx="50" cy="50" r="50" fill="url(#globe-gradient)" />
            <circle cx="50" cy="50" r="50" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" fill="none" />
            <circle cx="50" cy="50" r="50" stroke="rgba(0,0,0,0.5)" strokeWidth="4" fill="none" style={{boxShadow: 'inset 0 0 20px #000'}} />
            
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
    </div>
  );
};

export default EarthGlobe;
