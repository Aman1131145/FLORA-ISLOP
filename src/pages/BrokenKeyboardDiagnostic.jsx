import { useState } from 'react'

const emojiVowels = ['😀', '👻', '🤖', '🎃', '🫠']
const randomKeys = 'asdfghjklqwertyuiopzxcvbnm1234567890'

function randomEmojiVowel() {
  return emojiVowels[Math.floor(Math.random() * emojiVowels.length)]
}

function randomDump(length) {
  let output = ''
  for (let i = 0; i < length; i += 1) {
    output += randomKeys[Math.floor(Math.random() * randomKeys.length)]
  }
  return output
}

function BrokenKeyboardDiagnostic({ onBack }) {
  const [value, setValue] = useState('')
  const [isLagging, setIsLagging] = useState(false)

  const onKeyDown = (event) => {
    if (event.key === 'Tab') {
      return
    }

    event.preventDefault()

    if (event.key === 'Backspace') {
      setValue((current) => current.slice(0, -1))
      return
    }

    if (event.key.length !== 1) {
      return
    }

    const transformed = /[aeiou]/i.test(event.key) ? randomEmojiVowel() : event.key

    if (!isLagging && Math.random() < 0.18) {
      setIsLagging(true)
      window.setTimeout(() => {
        setValue((current) => `${current}${transformed}${randomDump(50)}`)
        setIsLagging(false)
      }, 900)
      return
    }

    setValue((current) => `${current}${transformed}`)
  }

  return (
    <main className="app-shell page page-keyboard">
      <header className="header-row page-header">
        <h1>Keyboard Diagnostic</h1>
        <button className="ghost" type="button" onClick={onBack}>
          Back
        </button>
      </header>

      <section className="full-card page-stage split keyboard-panel">
        <div>
          <p>Type your name to verify identity.</p>
          <input
            type="text"
            value={value}
            onKeyDown={onKeyDown}
            onChange={() => {}}
            placeholder="Type here"
            className="text-input"
          />
          {isLagging ? <p>Input lag detected...</p> : null}
        </div>

        <aside className="flash-warning">Error: Mechanical Keyboard Fluid Leak Detected</aside>
      </section>
    </main>
  )
}

export default BrokenKeyboardDiagnostic
