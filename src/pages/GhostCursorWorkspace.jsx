import { useRef, useState } from 'react'

function randomBetween(min, max) {
  return Math.random() * (max - min) + min
}

function playClownHorn() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext
  if (!AudioContextConstructor) {
    return
  }

  const ctx = new AudioContextConstructor()
  const now = ctx.currentTime
  const master = ctx.createGain()
  master.gain.value = 0.12
  master.connect(ctx.destination)

  const notes = [370, 277, 415]
  notes.forEach((freq, index) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'square'
    osc.frequency.value = freq

    const start = now + index * 0.12
    const end = start + 0.14

    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.exponentialRampToValueAtTime(0.6, start + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, end)

    osc.connect(gain)
    gain.connect(master)
    osc.start(start)
    osc.stop(end)
  })

  window.setTimeout(() => {
    ctx.close()
  }, 700)
}

function GhostCursorWorkspace({ onBack }) {
  const submitRef = useRef(null)
  const approveRef = useRef(null)
  const [submitPos, setSubmitPos] = useState({ x: 16, y: 28 })
  const [approvePos, setApprovePos] = useState({ x: 64, y: 64 })
  const [jumpCount, setJumpCount] = useState(0)
  const [caught, setCaught] = useState(false)
  const [confettiBurst, setConfettiBurst] = useState([])

  const mayJump = jumpCount < 15

  const moveButton = (setter) => {
    setter({
      x: randomBetween(6, 78),
      y: randomBetween(14, 84)
    })
    setJumpCount((current) => current + 1)
  }

  const checkProximity = (event) => {
    if (!mayJump || caught) {
      return
    }

    const targets = [
      { ref: submitRef, setter: setSubmitPos },
      { ref: approveRef, setter: setApprovePos }
    ]

    targets.forEach(({ ref, setter }) => {
      const rect = ref.current?.getBoundingClientRect()
      if (!rect) {
        return
      }

      const dx = Math.max(rect.left - event.clientX, 0, event.clientX - rect.right)
      const dy = Math.max(rect.top - event.clientY, 0, event.clientY - rect.bottom)
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance <= 10) {
        moveButton(setter)
      }
    })
  }

  const celebrateCatch = () => {
    if (caught) {
      return
    }

    setCaught(true)
    playClownHorn()

    const burst = Array.from({ length: 28 }).map((_, index) => ({
      id: index,
      left: randomBetween(5, 95),
      delay: randomBetween(0, 0.35),
      hue: Math.floor(randomBetween(0, 360))
    }))

    setConfettiBurst(burst)
  }

  return (
    <main className="app-shell page page-ghost">
      <header className="header-row page-header">
        <h1>Productivity Dashboard</h1>
        <button className="ghost" type="button" onClick={onBack}>
          Back
        </button>
      </header>

      <section className="full-card page-stage dashboard ghost-dashboard" onMouseMove={checkProximity}>
        <p>Daily throughput: 98.4%</p>
        <p>Pending approvals: 2</p>

        <button
          ref={submitRef}
          type="button"
          className="jump-button"
          style={{ left: `${submitPos.x}%`, top: `${submitPos.y}%` }}
          onClick={celebrateCatch}
        >
          Submit Report
        </button>

        <button
          ref={approveRef}
          type="button"
          className="jump-button"
          style={{ left: `${approvePos.x}%`, top: `${approvePos.y}%` }}
          onClick={celebrateCatch}
        >
          Approve
        </button>

        {caught ? <p className="success-note">Caught it.</p> : <p>Try to click a moving button.</p>}

        {confettiBurst.map((piece) => (
          <span
            key={piece.id}
            className="confetti"
            style={{
              left: `${piece.left}%`,
              animationDelay: `${piece.delay}s`,
              background: `hsl(${piece.hue}, 85%, 55%)`
            }}
          />
        ))}
      </section>
    </main>
  )
}

export default GhostCursorWorkspace
