import { useState, useEffect } from 'react'

export function useDashboardSimulation() {
  const [data, setData] = useState({
    temp: 28.5, hum: 75.0, nh3: 12, fanRpm: 1850, fanPwm: 75,
    peltierMode: 'HEATING', peltierPower: 65, humidifierActive: true,
    pidError: 0.15, fuzzyRule: 'IF Temperature IS HOT AND Humidity IS DRY THEN CoolingFan IS HIGH',
    systemLogs: [
      '[12:00:01] System initialized successfully.',
      '[12:00:05] Connecting to ESP32-C3 via WebSocket...',
      '[12:00:10] Connected. Handshake complete.',
      '[12:05:22] Fuzzy Rule Update: Rule 14 Triggered.'
    ],
    power: 14.2, voltage: 12.1, current: 1.17, uptime: '12h 4m'
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const temp = +(prev.temp + (Math.random() - 0.5)).toFixed(1)
        const hum = +(prev.hum + (Math.random() - 0.5)).toFixed(1)
        const nh3 = Math.floor(10 + Math.random() * 5)
        const fanRpm = 1800 + Math.floor(Math.random() * 100)
        const newLog = Math.random() > 0.95
          ? [`[${new Date().toLocaleTimeString('en-GB', { hour12: false })}] PID correction applied: New PWM ${Math.floor(Math.random() * 100)}%`, ...prev.systemLogs].slice(0,10)
          : prev.systemLogs

        return {
          ...prev,
          temp, hum, nh3, fanRpm,
          peltierMode: temp > 29 ? 'COOLING' : 'HEATING',
          peltierPower: Math.floor(Math.random() * 100),
          humidifierActive: hum < 70,
          pidError: +(Math.random() * 0.3).toFixed(2),
          fuzzyRule: `IF Temperature IS ${temp > 29 ? 'HOT' : (temp < 27 ? 'COLD' : 'NORMAL')} AND Humidity IS ${hum < 70 ? 'DRY' : 'WET'} THEN CoolingFan IS ${temp > 29 ? 'HIGH' : 'LOW'}`,
          systemLogs: newLog,
          uptime: `${Math.floor(Math.random()*24)}h ${Math.floor(Math.random()*60)}m`
        }
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return data
}