import { useState } from 'react'

const deployCards = [
  'Ship now. Add monitoring later and call it "observability-first".',
  'Delay 12 minutes for ceremonial cache clearing.',
  'Ping one random teammate and ask for "gut check approval".',
  'Rollback pre-emptively to look proactive.'
]

function OracleDeployConsole({ onBack }) {
  const [drawCount, setDrawCount] = useState(0)
  const [message, setMessage] = useState('Awaiting your deployment question...')

  const drawCard = () => {
    const nextDraw = drawCount + 1
    setDrawCount(nextDraw)

    if (nextDraw >= 3) {
      setMessage('The oracle has spoken: rollback required, Mercury entered retrograde.')
      return
    }

    setMessage(deployCards[Math.floor(Math.random() * deployCards.length)])
  }

  return (
    <main className="app-shell page page-oracle theme-oracle">
      <header className="header-row page-header">
        <h1>Oracle Deploy Console</h1>
        <button className="ghost" type="button" onClick={onBack}>
          Back
        </button>
      </header>

      <section className="full-card page-stage oracle-panel oracle-stage">
        <p>Ask the deployment oracle if your release is blessed.</p>
        <p className="oracle-message">{message}</p>
        <div className="row-gap">
          <button type="button" onClick={drawCard}>
            Draw Oracle Card
          </button>
          <button
            type="button"
            className="ghost"
            onClick={() => {
              setDrawCount(0)
              setMessage('Awaiting your deployment question...')
            }}
          >
            Reset Ritual
          </button>
        </div>
      </section>
    </main>
  )
}

export default OracleDeployConsole
