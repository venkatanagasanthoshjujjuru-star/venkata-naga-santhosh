import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music2, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';

const TRACKS = [
  {
    title: "Synthwave Dreams",
    artist: "AI Orchestra",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/synth/200/200"
  },
  {
    title: "Neon Horizon",
    artist: "Cyber Echo",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/neon/200/200"
  },
  {
    title: "Digital Rain",
    artist: "Binary Pulse",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/rain/200/200"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipTrack = (direction: 'next' | 'prev') => {
    if (direction === 'next') {
      setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    } else {
      setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    }
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = currentTrack.url;
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      }
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(isNaN(p) ? 0 : p);
    };

    const handleEnded = () => skipTrack('next');

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);
    
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  return (
    <div className="w-full h-24 border-t border-[#ff00ff]/20 bg-[#0a0a0a] px-8 flex items-center gap-12">
      <audio ref={audioRef} preload="auto" />
      
      {/* Track Info */}
      <div className="flex items-center gap-4 w-64">
        <div className="w-12 h-12 bg-gradient-to-br from-[#00f3ff] to-[#ff00ff] flex items-center justify-center p-0.5 rounded shadow-[0_0_15px_rgba(0,243,255,0.2)]">
          <div className="w-full h-full bg-[#050505] flex items-center justify-center text-[#00f3ff]">
            <Music2 size={24} />
          </div>
        </div>
        <div className="overflow-hidden">
          <div className="text-sm font-bold truncate text-white uppercase tracking-wider">{currentTrack.title}</div>
          <div className="text-[10px] uppercase opacity-50 tracking-wider text-[#00f3ff]">Now Playing</div>
        </div>
      </div>

      {/* Controls & Progress */}
      <div className="flex-1 flex flex-col items-center gap-2">
        <div className="flex items-center gap-8">
          <button 
            onClick={() => skipTrack('prev')}
            className="text-[#e0e0e0] opacity-50 hover:opacity-100 transition-opacity"
          >
            <SkipBack size={20} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-12 h-12 rounded-full border-2 border-[#00f3ff] text-[#00f3ff] flex items-center justify-center hover:bg-[#00f3ff]/10 shadow-[0_0_15px_rgba(0,243,255,0.3)] transition-all"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} className="ml-1" fill="currentColor" />}
          </button>

          <button 
            onClick={() => skipTrack('next')}
            className="text-[#e0e0e0] opacity-50 hover:opacity-100 transition-opacity"
          >
            <SkipForward size={20} />
          </button>
        </div>

        <div className="w-full max-w-lg flex items-center gap-4">
          <span className="text-[10px] font-mono opacity-40">{fmt(audioRef.current?.currentTime || 0)}</span>
          <div className="flex-1 h-1 bg-[#1a1a1a] rounded-full relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#00f3ff] to-[#ff00ff]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-[10px] font-mono opacity-40">{fmt(audioRef.current?.duration || 0)}</span>
        </div>
      </div>

      {/* Volume (Visual Only) */}
      <div className="w-64 flex justify-end gap-6 items-center">
        <div className="flex items-center gap-3 opacity-50">
          <Volume2 size={16} />
          <div className="w-24 h-1 bg-[#1a1a1a] rounded-full overflow-hidden">
            <div className="w-3/4 h-full bg-[#00f3ff]"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function fmt(seconds: number) {
  if (isNaN(seconds)) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
