import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { NeonBackground } from './components/NeonBackground';

export default function App() {
  return (
    <div className="h-screen w-full bg-black text-white font-sans flex flex-col overflow-hidden border-8 border-cyan relative selection:bg-magenta selection:text-black">
      <NeonBackground />
      
      <header className="h-24 px-8 flex items-center justify-between border-b-4 border-magenta bg-black z-10 shrink-0">
        <div className="text-2xl md:text-4xl font-pixel text-cyan glitch" data-text="SYS.OP.ARCADE">
          SYS.OP.ARCADE
        </div>
        <div className="text-magenta font-pixel text-[10px] md:text-xs animate-pulse hidden md:block">
          WARNING: UNSTABLE CONNECTION
        </div>
      </header>

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-0 z-10 overflow-hidden">
        <aside className="bg-black border-r-4 border-cyan p-8 flex flex-col gap-6 overflow-y-auto">
          <MusicPlayer />
        </aside>

        <div className="flex items-center justify-center bg-black/50 relative p-8 overflow-y-auto">
          <SnakeGame />
        </div>
      </main>
    </div>
  );
}
