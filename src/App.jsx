import Header from './components/Header'
import LeftPanel from './components/LeftPanel'
import CenterPanel from './components/CenterPanel'
import RightPanel from './components/RightPanel'
import Footer from './components/Footer'
import { useDashboardSimulation } from './components/Simulator'

export default function App() {
  const {
    temp, hum, nh3, fanRpm, fanPwm, peltierMode, peltierPower,
    humidifierActive, pidError, fuzzyRule, systemLogs, power, voltage, current, uptime
  } = useDashboardSimulation()

  return (
    <div className="p-4 lg:p-6 relative">
      <div className="scanline"></div>
      <Header />
      <main className="grid grid-cols-12 gap-6 mt-6">
        <LeftPanel temp={temp} hum={hum} nh3={nh3} uptime={uptime} />
        <CenterPanel temp={temp} hum={hum} nh3={nh3} pidError={pidError} fuzzyRule={fuzzyRule} />
        <RightPanel
          fanRpm={fanRpm} fanPwm={fanPwm} peltierMode={peltierMode}
          peltierPower={peltierPower} humidifierActive={humidifierActive}
        />
      </main>
      <Footer systemLogs={systemLogs} power={power} voltage={voltage} current={current} />
    </div>
  )
}