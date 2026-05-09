import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTerminal } from '@fortawesome/free-solid-svg-icons'

export default function Footer({ systemLogs, power, voltage, current }) {
  return (
    <footer className="mt-6 grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-9 glass-card p-4 overflow-hidden h-24">
        <div className="flex items-center gap-2 mb-2 text-xs font-bold opacity-60">
          <FontAwesomeIcon icon={faTerminal} /> SYSTEM LOGS
        </div>
        <div className="text-[10px] font-mono text-gray-400 space-y-1 overflow-y-auto h-12">
          {systemLogs.map((log, i) => <p key={i}>{log}</p>)}
        </div>
      </div>
      <div className="col-span-12 lg:col-span-3 glass-card p-4 flex flex-col justify-center gap-2">
        <div className="flex justify-between items-center text-xs">
          <span className="opacity-60 uppercase">Power Consumption</span>
          <span className="text-cyan-400 font-mono">{power} Watt</span>
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className="opacity-60 uppercase">V / I Level</span>
          <span className="text-orange-400 font-mono">{voltage}V / {current}A</span>
        </div>
      </div>
    </footer>
  )
}