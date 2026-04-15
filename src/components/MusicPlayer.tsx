import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  { id: 1, title: "SYS_PULSE", artist: "AI_CORE_01", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "MEM_DRIFT", artist: "AI_CORE_02", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "NET_HORIZON", artist: "AI_CORE_03", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.pause();
      else audioRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const handleSkip = (direction: 'next' | 'prev') => {
    let nextIndex = direction === 'next' ? currentTrackIndex + 1 : currentTrackIndex - 1;
    if (nextIndex >= TRACKS.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = TRACKS.length - 1;
    setCurrentTrackIndex(nextIndex);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Playback failed", e));
    }
  }, [currentTrackIndex, isPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) setProgress((current / duration) * 100);
    }
  };

  return (
    <div className="border-4 border-magenta p-4 bg-black text-cyan font-sans uppercase w-full">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => handleSkip('next')}
      />
      
      <div className="text-3xl mb-6 border-b-4 border-cyan pb-2 glitch" data-text="AUDIO_DECRYPT">AUDIO_DECRYPT</div>
      
      <div className="space-y-4 mb-8">
        {TRACKS.map((track, i) => (
          <div 
            key={track.id} 
            onClick={() => { setCurrentTrackIndex(i); setIsPlaying(true); }}
            className={`p-3 border-2 cursor-pointer transition-colors ${i === currentTrackIndex ? 'border-cyan bg-cyan text-black' : 'border-magenta text-magenta hover:bg-magenta hover:text-black'}`}
          >
            <div className="font-pixel text-[10px] mb-2">SEQ_{track.id}: {track.title}</div>
            <div className="text-lg">{track.artist}</div>
          </div>
        ))}
      </div>
      
      <div className="border-2 border-cyan p-4 flex flex-col gap-6 bg-black">
        <div className="flex justify-between items-center">
          <span className="font-pixel text-[10px] text-magenta animate-pulse">
            STATUS: {isPlaying ? 'STREAMING' : 'HALTED'}
          </span>
          <div className="flex gap-3">
            <button onClick={() => handleSkip('prev')} className="border-2 border-cyan px-3 py-1 hover:bg-cyan hover:text-black font-pixel text-xs">{'<<'}</button>
            <button onClick={togglePlay} className="border-2 border-magenta px-5 py-1 hover:bg-magenta hover:text-black font-pixel text-xs">{isPlaying ? '||' : '>'}</button>
            <button onClick={() => handleSkip('next')} className="border-2 border-cyan px-3 py-1 hover:bg-cyan hover:text-black font-pixel text-xs">{'>>'}</button>
          </div>
        </div>
        <div className="h-4 border-2 border-magenta relative bg-black">
          <div className="absolute top-0 left-0 h-full bg-cyan transition-all duration-100" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
};
