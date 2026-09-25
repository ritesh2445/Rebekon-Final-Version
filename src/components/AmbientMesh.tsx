import React from 'react';

/**
 * AmbientMesh provides ultra-clean, high-performance subtle architectural accents
 * for the Plain Pink & Blue Ultra-Professional corporate styling.
 */
export const AmbientMesh: React.FC = () => {
  return (
    <div 
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden transform-gpu [contain:strict]" 
      aria-hidden="true"
    >
      {/* Subtle top grid lines */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(#0066FF 1px, transparent 1px), linear-gradient(90deg, #0066FF 1px, transparent 1px)`,
          backgroundSize: '64px 64px'
        }}
      />
      {/* Top subtle blue rim lighting */}
      <div 
        className="absolute top-0 right-1/4 w-[600px] h-[300px] rounded-full opacity-10 blur-[100px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #0066FF 0%, transparent 70%)' }}
      />
    </div>
  );
};

export default AmbientMesh;
