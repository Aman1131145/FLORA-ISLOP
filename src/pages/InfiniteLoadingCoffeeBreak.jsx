import { useEffect, useState } from 'react'
import catSuit from '../assets/cat-suit.svg'

const loadingMessages = [
  'Connecting to server...',
  'Recalculating calories...',
  "Checking if you're actually working...",
  'Finding the pizza guy...'
]

function InfiniteLoadingCoffeeBreak({ onBack }) {
  const [seconds, setSeconds] = useState(0)
  const [msgIndex, setMsgIndex] = useState(0)

  useEffect(() => {
    const secondTimer = window.setInterval(() => {
      setSeconds((current) => current + 1)
    }, 1000)

    const messageTimer = window.setInterval(() => {
      setMsgIndex((current) => (current + 1) % loadingMessages.length)
    }, 2500)

    return () => {
      window.clearInterval(secondTimer)
      window.clearInterval(messageTimer)
    }
  }, [])

  const finished = seconds >= 120

  return (
    <main className="app-shell page page-loading">
      <header className="header-row page-header">
        <h1>Bonus Structure Loader</h1>
        <button className="ghost" type="button" onClick={onBack}>
          Back
        </button>
      </header>

      <section className="full-card page-stage center loading-panel">
        {!finished ? (
          <>
            <div className="spinner" aria-hidden="true" />
            <p>{loadingMessages[msgIndex]}</p>
            <p>Elapsed: {seconds}s</p>
          </>
        ) : (
          <>
            <img src={catSuit} alt="Cat in a suit" className="cat-image" />
            <h2>Your meeting could have been an email. Go take a walk.</h2>
          </>
        )}
      </section>
    </main>
  )
}

export default InfiniteLoadingCoffeeBreak
