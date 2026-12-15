import { useState, useRef } from 'react'
import { Play, Pause, Music } from 'lucide-react'

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [showPanel, setShowPanel] = useState(false)
  const [volume, setVolume] = useState(0.5)

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
    } else {
      audio.play().catch(err => console.error('播放被拦截：', err))
    }
    setPlaying(!playing)
  }

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value)
    setVolume(val)
    if (audioRef.current) audioRef.current.volume = val
  }

  return (
    <div 
      className="fixed bottom-6 right-6 z-50"
      onMouseEnter={() => setShowPanel(true)}
      onMouseLeave={() => setShowPanel(false)}
    >
      <audio
        ref={audioRef}
        src="/music/bgm.mp3"
        loop
        preload="auto"
        onEnded={() => setPlaying(false)}
      />

      {/* 展开面板：放在按钮上方*/}
      <div
        className={`mb-3 bg-white/90 backdrop-blur-md rounded-xl shadow-xl border border-slate-200 p-3 w-64 transition-all duration-200 origin-bottom-right ${
          showPanel 
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 scale-95 translate-y-2 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
          <Music className="w-3 h-3" /> 背景音乐
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
          className="w-full accent-indigo-500"
        />
      </div>

      {/* 主按钮 */}
      <button
        onClick={togglePlay}
        className="w-12 h-12 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg flex items-center justify-center transition-all active:scale-95"
      >
        {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
      </button>
    </div>
  )
}