import React from 'react';

interface McsLogoProps {
  className?: string;
  fillColor?: string;
  starColor?: string;
}

export function McsLogo({ 
  className = "w-full h-full", 
  fillColor = "currentColor",
  starColor = "currentColor"
}: McsLogoProps) {
  return (
    <img 
      src="/src/assets/images/mcs_star_logo_1781945118591.jpg" 
      alt="MCS Logo" 
      className={`${className} object-contain rounded-full`}
      referrerPolicy="no-referrer"
    />
  );
}
