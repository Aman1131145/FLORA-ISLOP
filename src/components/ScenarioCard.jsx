import Panel from './Panel'
import { useState } from 'react'

const spookyPrompts = [
  'Someone whispered your name from the browser tab.',
  'A hidden process just blinked in the corner.',
  'The room got quiet for exactly 3.7 seconds.',
  'A fake security daemon is requesting eye contact.'
]

export default function ScenarioCard({ scenario, onRefresh, reveal, onReveal, onTriggerScare }) {
  const [promptIndex, setPromptIndex] = useState(0)

  if (!scenario) {
    return null
  }

  const triggerMysteryPrompt = () => {
    const nextIndex = Math.floor(Math.random() * spookyPrompts.length)
    setPromptIndex(nextIndex)

    if (Math.random() > 0.55 && onTriggerScare) {
      onTriggerScare(`Signal intercepted: ${spookyPrompts[nextIndex]}`)
    }
  }

  const openMysteryBox = () => {
    if (onTriggerScare) {
      onTriggerScare('Mystery box unlocked. Nobody should have clicked that.')
    }
  }

  return (
    <Panel title="" className="scenario-panel">

      <div className="actions">
        {onRefresh ? (
          <button type="button" onClick={onRefresh}>
            Shuffle
          </button>
        ) : null}
        <button type="button" className="secondary" onClick={onReveal}>
          {reveal ? 'Hide' : 'Reveal'}
        </button>
      </div>

      <div className="interactive-lab">
        <div className="actions">
          <button type="button" onClick={triggerMysteryPrompt}>
            Trigger 1
          </button>
          <button type="button" className="secondary" onClick={openMysteryBox}>
            Trigger 2
          </button>
        </div>
      </div>

      {reveal ? (
        <div className="reveal-box" role="status">
          <p>{spookyPrompts[promptIndex]}</p>
        </div>
      ) : null}
    </Panel>
  )
}
