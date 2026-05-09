import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWind, faCircle } from '@fortawesome/free-solid-svg-icons'

export default function LeftPanel({ temp, hum, nh3, uptime }) {
  const gaugeOffset = 440 - (temp / 50) * 440
  const gaugeColor = temp > 32 ? 'var(--neon-red)' : temp < 25 ? '#0066ff' : 'var(--neon-blue)'

  const airQuality = nh3 < 15 ? 'EXCELLENT' : nh3 < 30 ? 'MODERATE' : 'POOR'
  const airColor = nh3 < 15 ? 'text-green-400 border-green-500/30 bg-green-500/10' : 
                   nh3 < 30 ? 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10' : 
                   'text-red-400 border-red-500/30 bg-red-500/10'

  return (
    <section className="col-span-12 lg:col-span-3 flex flex-col gap-6">
      {/* Temperature Gauge */}
      <div className="glass-card p-4 relative overflow-hidden">
        <h3 className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-widest">Main Cage Temp</h3>
        <div className="flex flex-col items-center justify-center relative py-4">
          <svg className="w-40 h-40 transform -rotate-90">
            <circle cx="80" cy="80" r="70" stroke="rgba(255,255,255,0.05)" strokeWidth="12" fill="transparent" />
            <circle cx="80" cy="80" r="70" stroke={gaugeColor} strokeWidth="12" fill="transparent"
              strokeDasharray="440" strokeDashoffset={gaugeOffset} strokeLinecap="round"
              className="transition-all duration-1000" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold font-mono neon-text-blue">{temp}</span>
            <span className="text-xs opacity-60">Celsius</span>
          </div>
        </div>
        <div className="flex justify-between mt-2 text-[10px] font-bold opacity-60">
          <span>0°C</span><span>IDEAL: 27-29°C</span><span>50°C</span>
        </div>
      </div>

      {/* Humidity */}
      <div className="glass-card p-4">
        <h3 className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-widest">Humidity Level</h3>
        <div className="flex items-end gap-6 h-48 px-4">
          <div className="flex-1 bg-gray-900 rounded-full h-full relative border border-cyan-900/50 overflow-hidden">
            <div className="absolute bottom-0 w-full liquid-fill" style={{ height: `${hum}%` }}></div>
          </div>
          <div className="flex flex-col justify-between h-full py-2 font-bold font-mono text-xs opacity-60">
            <span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span>
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-3xl font-bold font-mono text-cyan-400">{hum}</span>
            <span className="text-[10px] opacity-60">% RH</span>
          </div>
        </div>
      </div>

      {/* Air Quality */}
      <div className="glass-card p-4">
        <h3 className="text-xs font-bold text-gray-400 uppercase mb-3 tracking-widest">Air Quality (NH3/MQ135)</h3>
        <div className={`p-3 border rounded-lg flex justify-between items-center ${airColor}`}>
          <div>
            <p className="font-bold">{airQuality}</p>
            <p className="text-[10px] opacity-60">Ammonia detected: <span>{nh3}</span> ppm</p>
          </div>
          <FontAwesomeIcon icon={faWind} className="text-2xl" />
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4 text-[10px] font-bold">
          <div className="p-2 bg-white/5 rounded border border-white/10 uppercase">
            Latency: <span className="text-cyan-400">24ms</span>
          </div>
          <div className="p-2 bg-white/5 rounded border border-white/10 uppercase">
            Uptime: <span className="text-cyan-400">{uptime}</span>
          </div>
        </div>
      </div>
    </section>
  )
}