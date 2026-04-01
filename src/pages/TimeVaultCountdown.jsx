import { useEffect, useState } from 'react'

function TimeVaultCountdown({ onBack }) {
  const [seconds, setSeconds] = useState(30)
  const [cycles, setCycles] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          setCycles((count) => count + 1)
          return 47
        }
        return current - 1
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <main className="app-shell page page-vault theme-vault">
      <header className="header-row page-header">
        <h1>Time Vault Countdown</h1>
        <button className="ghost" type="button" onClick={onBack}>
          Back
        </button>
      </header>

      <section className="full-card page-stage vault-panel center vault-stage">
        <p className="vault-label">Re-authenticating timeline integrity</p>
        <p className="vault-time">00:{String(seconds).padStart(2, '0')}</p>
        <p>
          {cycles === 0
            ? 'Do not switch tabs while synchronization is in progress.'
            : `Loop ${cycles}: temporal drift detected, recalibrating...`}
        </p>
      </section>
    </main>
  )
}

export default TimeVaultCountdown
