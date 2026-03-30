import React from 'react';
import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-400 font-digital overflow-hidden relative flex flex-col p-4 md:p-8 uppercase selection:bg-fuchsia-500 selection:text-black">
      <div className="scanlines"></div>
      <div className="static-noise"></div>

      {/* Header */}
      <header className="w-full border-b-4 border-fuchsia-500 pb-4 mb-12 flex flex-col md:flex-row justify-between items-start md:items-end screen-tear z-10 relative">
        <div>
          <h1 className="text-5xl md:text-7xl font-black glitch-text" data-text="SYS.TERMINAL_V9.0.1">SYS.TERMINAL_V9.0.1</h1>
          <p className="text-fuchsia-500 text-2xl tracking-widest mt-2">STATUS: COMPROMISED</p>
        </div>
        <div className="text-left md:text-right mt-4 md:mt-0 text-xl">
          <p className="text-cyan-400">UPLINK: ESTABLISHED</p>
          <p className="text-fuchsia-500 animate-pulse">WARNING: ANOMALY DETECTED</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-8 h-full flex-1">
        
        {/* Left: Music Player */}
        <div className="w-full lg:w-1/3 flex flex-col border-4 border-cyan-400 p-6 bg-black/80 relative">
          <div className="absolute top-0 left-0 bg-cyan-400 text-black px-3 py-1 text-xl font-bold -translate-y-full border-t-4 border-l-4 border-r-4 border-cyan-400">MOD: AUDIO_STREAM</div>
          <div className="mt-4 flex-1 flex flex-col justify-center">
            <MusicPlayer />
          </div>
        </div>

        {/* Right: Snake Game */}
        <div className="w-full lg:w-2/3 flex flex-col border-4 border-fuchsia-500 p-6 bg-black/80 relative">
          <div className="absolute top-0 left-0 bg-fuchsia-500 text-black px-3 py-1 text-xl font-bold -translate-y-full border-t-4 border-l-4 border-r-4 border-fuchsia-500">MOD: KINETIC_SIMULATION</div>
          <div className="mt-4 flex-1 flex items-center justify-center">
            <SnakeGame />
          </div>
        </div>

      </div>
    </div>
  );
}
