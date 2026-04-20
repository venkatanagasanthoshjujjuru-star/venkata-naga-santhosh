/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Music, Gamepad2, Radio, Play } from 'lucide-react';
import { ReactNode } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="h-screen w-full bg-[#050505] text-[#e0e0e0] font-sans flex flex-col border-4 md:border-8 border-[#1a1a1a] overflow-hidden">
      
      {/* Header */}
      <header className="h-16 border-b border-[#00f3ff]/20 flex items-center justify-between px-8 bg-[#0a0a0a] flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-[#00f3ff] to-[#ff00ff] animate-pulse shadow-[0_0_15px_#00f3ff44]"></div>
          <h1 className="text-xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] to-[#ff00ff] uppercase italic">
            Synth-Snake OS
          </h1>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase text-[#00f3ff] opacity-70 tracking-widest">System Status</span>
            <span className="text-xs font-mono">AUDIO_SYNC_ACTIVE</span>
          </div>
          <div className="w-px h-8 bg-[#ffffff10]"></div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase text-[#ff00ff] opacity-70 tracking-widest">Global Node</span>
            <span className="text-xs font-mono text-[#ff00ff]">STRAT_READY</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar: Library */}
        <aside className="w-72 border-r border-[#00f3ff]/10 bg-[#080808] p-6 hidden lg:flex flex-col gap-6 overflow-y-auto">
          <section>
            <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#00f3ff] mb-4">Neon Library</h2>
            <div className="space-y-3">
              {[
                { title: 'Cyber Drift', artist: 'AI Generator 01', active: true },
                { title: 'Neon Pulse', artist: 'AI Generator 02', active: false },
                { title: 'Midnight Grid', artist: 'AI Generator 03', active: false },
              ].map((track) => (
                <div 
                  key={track.title}
                  className={`flex items-center gap-3 p-2 rounded transition-all cursor-pointer ${
                    track.active 
                    ? 'bg-[#00f3ff]/10 border border-[#00f3ff]/30 text-[#00f3ff]' 
                    : 'hover:bg-[#ffffff05] border border-transparent'
                  }`}
                >
                  <div className={`w-10 h-10 flex items-center justify-center border ${track.active ? 'bg-black border-[#00f3ff]/50' : 'bg-[#111] border-[#ffffff10]'}`}>
                    <Radio size={16} className={track.active ? 'text-[#00f3ff]' : 'text-zinc-600'} />
                  </div>
                  <div>
                    <div className="text-xs font-bold">{track.title}</div>
                    <div className="text-[10px] opacity-60 uppercase">{track.artist}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-auto">
            <div className="p-4 rounded-lg bg-[#ff00ff]/5 border border-[#ff00ff]/20">
              <div className="text-[10px] uppercase tracking-widest text-[#ff00ff] mb-1">Cyber Neural Link</div>
              <p className="text-[11px] leading-relaxed opacity-70 italic">
                Eat the magenta bits to double your multiplier. Keep the rhythm to stay alive.
              </p>
            </div>
          </section>
        </aside>

        {/* Center: Snake Game Window */}
        <section className="flex-1 bg-[#050505] flex flex-col items-center justify-center relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none neon-dots"></div>
          
          <div className="relative z-10 scale-90 md:scale-100">
             <SnakeGame />
          </div>
        </section>

        {/* Right Sidebar: Analytics */}
        <aside className="w-72 border-l border-[#ff00ff]/10 bg-[#080808] p-6 hidden xl:flex flex-col gap-6 overflow-y-auto">
          <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#ff00ff] mb-2">Game Analytics</h2>
          
          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-[10px] opacity-60 uppercase">
                <span>Snake Speed</span>
                <span className="text-[#00f3ff]">94%</span>
              </div>
              <div className="w-full h-1 bg-[#1a1a1a] rounded-full overflow-hidden">
                <div className="w-[94%] h-full bg-[#00f3ff] shadow-[0_0_5px_#00f3ff]"></div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-[10px] opacity-60 uppercase">
                <span>Sync Buffer</span>
                <span className="text-[#ff00ff]">32%</span>
              </div>
              <div className="w-full h-1 bg-[#1a1a1a] rounded-full overflow-hidden">
                <div className="w-[32%] h-full bg-[#ff00ff] shadow-[0_0_5px_#ff00ff]"></div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#ffffff05]">
              <div className="text-[10px] opacity-40 uppercase tracking-widest mb-4">Transmission Log</div>
              <div className="space-y-3 font-mono text-[11px]">
                {[
                  { date: '22.04.26', node: 'ALPHA', value: '3,200'},
                  { date: '21.04.26', node: 'BETA', value: '2,850'},
                  { date: '20.04.26', node: 'GAMMA', value: '4,250'}
                ].map((log, i) => (
                  <div key={i} className="flex justify-between items-center group cursor-pointer hover:text-white transition-colors">
                    <span className="opacity-60">{log.date}</span>
                    <span className="text-[9px] px-1 bg-zinc-800 rounded text-zinc-500">{log.node}</span>
                    <span className="text-[#00f3ff]">{log.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

      </main>

      {/* Footer: Music Player */}
      <footer className="flex-shrink-0">
        <MusicPlayer />
      </footer>
    </div>
  );
}

function nav_item({ icon, active = false }: { icon: ReactNode, active?: boolean }) {
  return (
    <button className={`p-3 rounded-2xl transition-all ${active ? 'bg-white/10 text-cyan-400' : 'text-zinc-500 hover:bg-white/5 hover:text-white'}`}>
      {icon}
    </button>
  );
}
