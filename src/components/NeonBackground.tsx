import React from 'react';

export const NeonBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-black">
      <div className="absolute inset-0 static-bg"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.05)_50%,rgba(255,0,255,0.05)_50%)] bg-[length:100%_4px] pointer-events-none" />
      <div className="absolute top-1/4 left-0 w-full h-1 bg-cyan opacity-50 animate-[tear_3s_infinite]" />
      <div className="absolute top-2/3 left-0 w-full h-2 bg-magenta opacity-30 animate-[tear_5s_infinite_reverse]" />
    </div>
  );
};
