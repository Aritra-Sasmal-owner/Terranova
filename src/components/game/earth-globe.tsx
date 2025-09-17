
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
  const healthOverlayColor = useMemo(() => {
    // Interpolate between a 'sickly' yellow-brown and a 'healthy' transparent blue.
    const sickRed = 180;
    const sickGreen = 160;
    const sickBlue = 100;

    const healthyRed = 173; // (from 'skyblue')
    const healthyGreen = 216; // (from 'skyblue')
    const healthyBlue = 230; // (from 'skyblue')

    const healthRatio = health / 100;

    const red = sickRed + (healthyRed - sickRed) * healthRatio;
    const green = sickGreen + (healthyGreen - sickGreen) * healthRatio;
    const blue = sickBlue + (healthyBlue - sickBlue) * healthRatio;

    // Overlay is more transparent at high health, more opaque at low health.
    const opacity = 0.5 - (healthRatio * 0.45);

    return `rgba(${Math.round(red)}, ${Math.round(green)}, ${Math.round(blue)}, ${opacity})`;
  }, [health]);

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

  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative w-full h-full aspect-square rounded-full overflow-hidden shadow-2xl">
         <Image 
            src="https://images.unsplash.com/photo-1564053489984-3c7bb6bd5a93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxlYXJ0aCUyMGZyb20lMjBzcGFjZXxlbnwwfHx8fDE3NTgxNzE4NTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Planet Earth"
            fill
            className="object-cover"
            data-ai-hint="planet earth space"
         />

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
                {/* Health Overlay */}
                <circle cx="50" cy="50" r="50" fill={healthOverlayColor} />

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
