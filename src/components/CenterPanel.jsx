import { useState, useEffect, useRef } from 'react'
import { Chart, registerables } from 'chart.js'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChartLine } from '@fortawesome/free-solid-svg-icons'

Chart.register(...registerables)

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { display: false }, ticks: { display: false } },
    y: { 
      grid: { color: 'rgba(255,255,255,0.05)' },
      ticks: { color: 'rgba(255,255,255,0.5)', font: { size: 10 } }
    }
  },
  elements: { line: { tension: 0.4, borderWidth: 2 }, point: { radius: 0 } }
}

function createChartData(initialVal, color) {
  return {
    labels: Array(20).fill(''),
    datasets: [{
      data: Array(20).fill(initialVal),
      borderColor: color,
      backgroundColor: `${color}1a`, // sedikit transparansi
      fill: true
    }]
  }
}

export default function CenterPanel({ temp, hum, nh3, pidError, fuzzyRule }) {
  const tempCanvas = useRef(null)
  const humCanvas = useRef(null)
  const airCanvas = useRef(null)
  const tempChart = useRef(null)
  const humChart = useRef(null)
  const airChart = useRef(null)

  useEffect(() => {
    if (tempCanvas.current) {
      tempChart.current = new Chart(tempCanvas.current, { type: 'line', data: createChartData(28, '#00f2ff'), options: chartOptions })
      humChart.current = new Chart(humCanvas.current, { type: 'line', data: createChartData(75, '#00ff88'), options: chartOptions })
      airChart.current = new Chart(airCanvas.current, { type: 'line', data: createChartData(15, '#ff8800'), options: chartOptions })
    }
    return () => {
      tempChart.current?.destroy()
      humChart.current?.destroy()
      airChart.current?.destroy()
    }
  }, [])

  // Update chart data when props change
  useEffect(() => { updateChart(tempChart.current, temp) }, [temp])
  useEffect(() => { updateChart(humChart.current, hum) }, [hum])
  useEffect(() => { updateChart(airChart.current, nh3) }, [nh3])

  function updateChart(chart, val) {
    if (!chart) return
    const data = chart.data.datasets[0].data
    data.shift()
    data.push(val)
    chart.update('none')
  }

  const [paused, setPaused] = useState(false) // unused but could be implemented

  return (
    <section className="col-span-12 lg:col-span-6 flex flex-col gap-6">
      <div className="glass-card p-6 flex-1">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
            <FontAwesomeIcon icon={faChartLine} className="text-cyan-400" /> Real-time Telemetry Analytics
          </h3>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/50 rounded text-[10px] hover:bg-cyan-500/40 transition">PAUSE</button>
            <button className="px-3 py-1 bg-red-500/20 border border-red-500/50 rounded text-[10px] hover:bg-red-500/40 transition">CLEAR</button>
          </div>
        </div>
        <div className="space-y-6">
          <div className="h-40 w-full"><canvas ref={tempCanvas}></canvas></div>
          <div className="h-40 w-full"><canvas ref={humCanvas}></canvas></div>
          <div className="h-40 w-full"><canvas ref={airCanvas}></canvas></div>
        </div>
      </div>

      {/* Fuzzy-PID Status */}
      <div className="glass-card p-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Fuzzy-PID Control Status</h3>
          <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-[10px] text-blue-400 border border-blue-500/30">AUTO MODE</span>
        </div>
        <div className="grid grid-cols-4 gap-4 mb-4">
          <div className="text-center"><p className="text-[10px] opacity-60 uppercase">Kp</p><p className="font-mono text-cyan-400 font-bold">2.45</p></div>
          <div className="text-center"><p className="text-[10px] opacity-60 uppercase">Ki</p><p className="font-mono text-cyan-400 font-bold">0.12</p></div>
          <div className="text-center"><p className="text-[10px] opacity-60 uppercase">Kd</p><p className="font-mono text-cyan-400 font-bold">1.08</p></div>
          <div className="text-center"><p className="text-[10px] opacity-60 uppercase">Error</p><p className="font-mono text-orange-400 font-bold">{pidError}</p></div>
        </div>
        <div className="p-3 bg-cyan-500/5 border border-cyan-500/20 rounded-lg">
          <p className="text-[10px] font-bold text-cyan-500 mb-1">ACTIVE FUZZY RULE:</p>
          <p className="text-xs italic font-mono text-gray-300">{fuzzyRule}</p>
        </div>
      </div>
    </section>
  )
}