import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFan, faCloud } from '@fortawesome/free-solid-svg-icons'

export default function RightPanel({ fanRpm, fanPwm, peltierMode, peltierPower, humidifierActive }) {
  const [fanOn, setFanOn] = useState(true)
  const [pwm, setPwm] = useState(75)

  const fanAnimation = fanOn ? 'fan-animate fan-slow' : 'fan-off'

  return (
    <section className="col-span-12 lg:col-span-3 flex flex-col gap-6">
      {/* Actuator Controls */}
      <div className="glass-card p-4">
        <h3 className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-widest">Actuator Control Center</h3>
        <div className="space-y-4">
          {/* Fan */}
          <div className="flex items-center justify-between p-3 border border-white/5 bg-white/5 rounded-lg">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center ${fanAnimation}`}>
                <FontAwesomeIcon icon={faFan} className="text-cyan-400" />
              </div>
              <div>
                <p className="text-xs font-bold">Cooling Fan</p>
                <p className="text-[10px] opacity-60"><span>{fanRpm}</span> RPM</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={fanOn} onChange={(e) => setFanOn(e.target.checked)} className="sr-only peer" />
              <div className="w-9 h-5 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-500"></div>
            </label>
          </div>

          {/* Peltier */}
          <div className="p-3 border border-white/5 bg-white/5 rounded-lg">
            <div className="flex justify-between mb-2">
              <p className="text-xs font-bold uppercase tracking-tighter">Peltier Element</p>
              <span className="text-[10px] text-orange-400 font-bold">{peltierMode}</span>
            </div>
            <div className="flex justify-between text-[10px] font-mono mb-2">
              <span>HOT: 42°C</span><span>COOL: 18°C</span>
            </div>
            <div className="w-full bg-gray-800 h-1 rounded-full overflow-hidden">
              <div className={`${peltierMode === 'HEATING' ? 'bg-orange-500' : 'bg-cyan-500'} h-full`} style={{ width: `${peltierPower}%` }}></div>
            </div>
          </div>

          {/* Humidifier */}
          <div className="flex items-center justify-between p-3 border border-white/5 bg-white/5 rounded-lg">
            <div className="flex items-center gap-3">
              <FontAwesomeIcon icon={faCloud} className="text-blue-400 text-xl w-10 text-center" />
              <p className="text-xs font-bold">Humidifier</p>
            </div>
            <span className={`px-2 py-1 text-[10px] rounded uppercase font-bold ${humidifierActive ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
              {humidifierActive ? 'Active' : 'Off'}
            </span>
          </div>

          {/* PWM Slider */}
          <div>
            <div className="flex justify-between mb-1">
              <p className="text-[10px] uppercase font-bold opacity-60">Global PWM Control</p>
              <p className="text-[10px] font-mono text-cyan-400">{pwm}%</p>
            </div>
            <input type="range" value={pwm} onChange={(e) => setPwm(e.target.value)} className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500" />
          </div>
        </div>
      </div>

      {/* Self Monitoring */}
      <div className="glass-card p-4">
        <h3 className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-widest">Self-Monitoring System</h3>
        <div className="space-y-2">
          {['System Health', 'Sensor 1 (DHT22)', 'Sensor 2 (DHT22)', 'Redundancy Check', 'Watchdog Timer'].map((item, idx) => {
            let status = 'ACTIVE', color = 'text-green-400'
            if (idx === 0) { status = '98.2%'; color = 'text-green-400' }
            else if (idx === 2) { status = 'ACTIVE'; color = 'text-green-400' }
            else if (idx === 4) { status = 'RUNNING'; color = 'text-blue-400' }
            return (
              <div key={item} className="flex justify-between text-xs py-1 border-b border-white/5">
                <span className="opacity-60">{item}</span>
                <span className={`${color} font-bold`}>{status}</span>
              </div>
            )
          })}
        </div>
        <div className="mt-4 p-2 bg-orange-500/10 border border-orange-500/30 rounded text-[10px] text-orange-400 flex items-start gap-2">
          <span>⚠</span>
          <span>NOTICE: Redundancy mode active. Minor deviation in Sensor 2 detected.</span>
        </div>
      </div>
    </section>
  )
}