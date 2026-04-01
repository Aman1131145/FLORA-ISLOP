import { useState } from 'react'

const moodReadings = [
  'Urgent: Your calendar has accumulated 14 hidden follow-up meetings.',
  'Alert: Your focus score dropped after hearing the word "alignment" three times.',
  'Warning: Slide deck fatigue is at 97%. Hydrate and question everything.',
  'Critical: You are one status update away from becoming a motivational quote.'
]

function MeetingMoodScanner({ onBack }) {
  const [stress, setStress] = useState(42)
  const [scanComplete, setScanComplete] = useState(false)

  const level = stress > 75 ? 'SEVERE' : stress > 45 ? 'ELEVATED' : 'MANAGEABLE'
  const reading = moodReadings[stress % moodReadings.length]

  return (
    <main className="app-shell page page-mood theme-neon">
      <header className="header-row page-header">
        <h1>Meeting Mood Scanner</h1>
        <button className="ghost" type="button" onClick={onBack}>
          Back
        </button>
      </header>

      <section className="full-card page-stage neon-panel mood-panel">
        <p>Set your current meeting stress level and run a "behavioral" scan.</p>
        <label htmlFor="stress-range" className="range-row">
          Stress Input: <strong>{stress}</strong>
        </label>
        <input
          id="stress-range"
          type="range"
          min="0"
          max="100"
          value={stress}
          onChange={(event) => {
            setStress(Number(event.target.value))
            setScanComplete(false)
          }}
          className="mood-range"
        />
        <div className="row-gap">
          <button type="button" onClick={() => setScanComplete(true)}>
            Run Scan
          </button>
        </div>

        {scanComplete ? (
          <div className="scan-result">
            <p className="scan-level">Status: {level}</p>
            <p>{reading}</p>
          </div>
        ) : null}
      </section>
    </main>
  )
}

export default MeetingMoodScanner
