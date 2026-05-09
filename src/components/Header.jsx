import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMicrochip } from '@fortawesome/free-solid-svg-icons'

export default function Header() {
  const [clock, setClock] = useState(new Date().toLocaleTimeString())

  useEffect(() => {
    const t = setInterval(() => setClock(new Date().toLocaleTimeString()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <header className="flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="flex items-center gap-4">
        <div className="p-3 glass-card neon-border-blue heartbeat">
          <FontAwesomeIcon icon={faMicrochip} className="text-2xl text-cyan-400" />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold neon-text-blue tracking-tighter">
            SMART MEALWORM FARMING <span className="text-white">IoT DASHBOARD</span>
          </h1>
          <p className="text-xs text-cyan-300 opacity-80 uppercase tracking-widest">
            Monitoring & Control System using Fuzzy-PID and Self-Monitoring
          </p>
        </div>
      </div>

      <div className="flex gap-3 flex-wrap justify-center">
        <div className="glass-card px-4 py-2 flex items-center gap-2 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></span>
          WIFI: <span className="text-green-400">ESP32-C3_7A2F</span>
        </div>
        <div className="glass-card px-4 py-2 flex items-center gap-2 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></span>
          CLOUD: <span className="text-green-400">ONLINE</span>
        </div>
        <div className="glass-card px-4 py-2 flex items-center gap-2 text-xs font-semibold">
          <span className="font-mono text-cyan-400">{clock}</span>
        </div>
      </div>
    </header>
  )
}