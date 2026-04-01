import { useEffect, useState } from 'react'

function CriticalUpdateLoop({ onBack }) {
  const [progress, setProgress] = useState(0)
  const [showCancelWarning, setShowCancelWarning] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (failed) {
      return undefined
    }

    const interval = window.setInterval(() => {
      setProgress((current) => {
        const next = Number((current + 0.01).toFixed(2))
        return Math.min(next, 99)
      })
    }, 10000)

    return () => window.clearInterval(interval)
  }, [failed])

  useEffect(() => {
    if (progress < 99 || failed) {
      return
    }

    const timer = window.setTimeout(() => {
      setFailed(true)
    }, 2200)

    return () => window.clearTimeout(timer)
  }, [progress, failed])

  const glitch = progress >= 99 && !failed

  return (
    <main className="app-shell page page-critical">
      <header className="header-row page-header">
        <h1>System Update</h1>
        <button className="ghost" type="button" onClick={onBack}>
          Back
        </button>
      </header>

      <section className={`full-card page-stage critical-panel ${glitch ? 'glitch' : ''}`}>
        {!failed ? (
          <>
            <p>Installing critical security update...</p>
            <div className="progress-track" aria-hidden="true">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <p>{progress.toFixed(2)}%</p>
            <div className="row-gap">
              <button type="button" onClick={() => setShowCancelWarning(true)}>
                Cancel
              </button>
            </div>
          </>
        ) : (
          <div className="error-box">
            <h2>Update failed. Please contact your local prankster to resume.</h2>
            <button
              type="button"
              onClick={() => {
                setFailed(false)
                setProgress(0)
              }}
            >
              Retry
            </button>
          </div>
        )}
      </section>

      {showCancelWarning ? (
        <div className="modal-backdrop">
          <section className="modal-card critical-modal">
            <h2>Canceling may result in permanent data loss. Are you sure?</h2>
            <div className="row-gap">
              <button
                type="button"
                onClick={() => {
                  setProgress(0)
                  setShowCancelWarning(false)
                }}
              >
                Yes
              </button>
              <button className="ghost" type="button" onClick={() => setShowCancelWarning(false)}>
                No
              </button>
            </div>
          </section>
        </div>
      ) : null}
    </main>
  )
}

export default CriticalUpdateLoop
