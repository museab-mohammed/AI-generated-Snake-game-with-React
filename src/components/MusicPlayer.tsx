import React, { useState, useEffect, useRef } from 'react';

const tracks = [
  { id: 1, title: "DATA_STREAM_01", artist: "UNKNOWN_ENTITY", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "CORRUPTED_SECTOR", artist: "SYSTEM_ERR", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "VOID_ECHO", artist: "NULL", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = tracks[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration > 0) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    skipForward();
  };

  return (
    <div className="w-full flex flex-col gap-6 font-digital text-2xl">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="border-2 border-fuchsia-500 p-4 bg-fuchsia-900/20 relative screen-tear">
        <div className="absolute -top-4 -left-0.5 bg-black px-2 text-fuchsia-500 text-lg border-2 border-fuchsia-500 border-b-0">CURRENT_PROCESS</div>
        <p className="text-cyan-400 mb-2 mt-2">TARGET: <span className="text-fuchsia-500 glitch-text" data-text={currentTrack.title}>{currentTrack.title}</span></p>
        <p className="text-cyan-400">ORIGIN: {currentTrack.artist}</p>
      </div>

      <div className="flex items-center gap-2 text-cyan-400">
        <span>[</span>
        <div className="flex-1 h-6 bg-black border-2 border-cyan-400 relative overflow-hidden">
           <div className="absolute top-0 left-0 h-full bg-fuchsia-500 transition-all duration-100" style={{ width: `${progress}%` }}></div>
           {/* Scanline over progress */}
           <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none"></div>
        </div>
        <span>]</span>
      </div>

      <div className="flex justify-between items-center border-2 border-cyan-400 p-2 bg-black">
        <button onClick={skipBack} className="hover:bg-cyan-400 hover:text-black px-3 py-1 transition-colors">&lt;&lt; REW</button>
        <button onClick={togglePlay} className="hover:bg-fuchsia-500 hover:text-black px-6 py-2 text-3xl border-2 border-fuchsia-500 text-fuchsia-500 transition-colors glitch-text" data-text={isPlaying ? 'PAUSE_EXEC' : 'INIT_PLAY'}>
          {isPlaying ? 'PAUSE_EXEC' : 'INIT_PLAY'}
        </button>
        <button onClick={skipForward} className="hover:bg-cyan-400 hover:text-black px-3 py-1 transition-colors">FWD &gt;&gt;</button>
      </div>
      
      <div className="text-right">
         <button onClick={toggleMute} className="text-fuchsia-500 hover:text-cyan-400 hover:underline">
           AUDIO_OUT: {isMuted ? 'DISABLED' : 'ENABLED'}
         </button>
      </div>
    </div>
  );
}
