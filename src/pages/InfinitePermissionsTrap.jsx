import { useMemo, useState } from 'react'

const basePermissionPrompts = [
  'Do you agree to the terms?',
  'Are you sure you read them?',
  "Click here to prove you aren't a robot.",
  "Click here to prove you aren't a robot who thinks they're a human.",
  'Grant clipboard awareness?',
  'Grant keyboard confidence?',
  'Grant mouse certainty?',
  'Grant desk-chair compatibility?',
  'Grant snack optimization rights?',
  'Complete enrollment?'
]

function InfinitePermissionsTrap({ onBack }) {
  const [started, setStarted] = useState(false)
  const [step, setStep] = useState(0)
  const [round, setRound] = useState(1)

  const prompts = useMemo(() => {
    return basePermissionPrompts.map((prompt, index) => {
      if (index < 4) {
        return prompt
      }
      return `${prompt} (Protocol v${round}.${index})`
    })
  }, [round])

  const atFinal = step === prompts.length - 1

  const nextPrompt = () => {
    if (atFinal) {
      setRound((current) => current + 1)
      setStep(0)
      return
    }

    setStep((current) => current + 1)
  }

  return (
    <main className="app-shell page page-permissions">
      <header className="header-row page-header">
        <h1>New Security Protocol Enrollment</h1>
        <button className="ghost" type="button" onClick={onBack}>
          Back
        </button>
      </header>

      <section className="full-card page-stage permissions-panel center">
        <button
          type="button"
          onClick={() => {
            setStarted(true)
            setStep(0)
          }}
        >
          Get Started
        </button>
      </section>

      {started ? (
        <div className="modal-backdrop">
          <section className="modal-card permissions-modal">
            <h2>{prompts[step]}</h2>
            <button type="button" onClick={nextPrompt}>
              {atFinal ? 'Complete' : 'OK'}
            </button>
          </section>
        </div>
      ) : null}
    </main>
  )
}

export default InfinitePermissionsTrap
