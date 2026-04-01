import { useEffect, useState } from 'react'
import './App.css'
import {
  prankPages,
  Home,
  CriticalUpdateLoop,
  GhostCursorWorkspace,
  InfinitePermissionsTrap,
  BrokenKeyboardDiagnostic,
  InfiniteLoadingCoffeeBreak,
  MeetingMoodScanner,
  OracleDeployConsole,
  TimeVaultCountdown
} from './pages'

const ghostImages = [
  '/ghosts/1093a501e647d8ab2d9d2dde98926cd6.jpg',
  '/ghosts/2bc5aaa56355239ed29c5e68ef18a163.jpg',
  '/ghosts/887129cdf3e59603adcbbbbb8e72a754.jpg',
  '/ghosts/a1dd7d834fcfc2b96bfd7fb2fe69c60f.jpg',
  '/ghosts/a28c13ae3c0daefce4e749cf819b2f4e.jpg',
  '/ghosts/a3c1bd30460a1dd5f1f84e0976d9352f.jpg',
  '/ghosts/cad032968a400230504191ad327f8881.jpg',
  '/ghosts/ec427b05b9655c5f63c6c693fcd48944.jpg'
]

function useSelectedPage() {
  const [selectedPage, setSelectedPage] = useState(() => {
    const pageId = new URLSearchParams(window.location.search).get('prank')
    return prankPages.find((page) => page.id === pageId)?.id ?? ''
  })

  useEffect(() => {
    const url = new URL(window.location.href)
    if (!selectedPage) {
      url.searchParams.delete('prank')
    } else {
      url.searchParams.set('prank', selectedPage)
    }
    window.history.replaceState(null, '', url)
  }, [selectedPage])

  return { selectedPage, setSelectedPage }
}

function ScarePopup({ onClose }) {
  const [imageUrl, setImageUrl] = useState('')

  useEffect(() => {
    const randomImage = ghostImages[Math.floor(Math.random() * ghostImages.length)]
    setImageUrl(randomImage ?? '')
  }, [])

  return (
    <div className="modal-backdrop scare-backdrop">
      <section className="modal-card scare-popup" role="dialog" aria-modal="true" aria-label="Scare alert">
        <div className="scare-media-wrap">
          {imageUrl ? (
            <>
              <img className="scare-image" src={imageUrl} alt="Ghost visual" loading="eager" />
              <p className="scare-eyes" aria-hidden="true">
                0_0
              </p>
            </>
          ) : (
            <p className="scare-loading">Ghost image pack unavailable.</p>
          )}
        </div>
        <button className="scare-close" type="button" onClick={onClose}>
          Make it stop
        </button>
      </section>
    </div>
  )
}

function App() {
  const { selectedPage, setSelectedPage } = useSelectedPage()
  const [showScarePopup, setShowScarePopup] = useState(false)

  useEffect(() => {
    const requestFullscreen = async () => {
      try {
        const elem = document.documentElement
        if (elem.requestFullscreen) {
          await elem.requestFullscreen()
        } else if (elem.webkitRequestFullscreen) {
          await elem.webkitRequestFullscreen()
        } else if (elem.mozRequestFullScreen) {
          await elem.mozRequestFullScreen()
        } else if (elem.msRequestFullscreen) {
          await elem.msRequestFullscreen()
        }
      } catch (err) {
        // Fullscreen request failed or was denied, continue normally
        console.warn('Fullscreen request denied or not available')
      }
    }

    const handleUserInteraction = () => {
      requestFullscreen()
      document.removeEventListener('click', handleUserInteraction)
      document.removeEventListener('touchstart', handleUserInteraction)
    }

    document.addEventListener('click', handleUserInteraction)
    document.addEventListener('touchstart', handleUserInteraction)

    return () => {
      document.removeEventListener('click', handleUserInteraction)
      document.removeEventListener('touchstart', handleUserInteraction)
    }
  }, [])

  useEffect(() => {
    setShowScarePopup(false)

    const scareTimer = window.setTimeout(() => {
      setShowScarePopup(true)
    }, 10000)

    return () => {
      window.clearTimeout(scareTimer)
    }
  }, [selectedPage])

  const pageById = {
    'critical-update': CriticalUpdateLoop,
    'ghost-cursor': GhostCursorWorkspace,
    'infinite-permissions': InfinitePermissionsTrap,
    'broken-keyboard': BrokenKeyboardDiagnostic,
    'infinite-loading': InfiniteLoadingCoffeeBreak,
    'meeting-mood': MeetingMoodScanner,
    'oracle-deploy': OracleDeployConsole,
    'time-vault': TimeVaultCountdown
  }

  const SelectedPage = pageById[selectedPage]
  const currentPage = SelectedPage ? (
    <SelectedPage onBack={() => setSelectedPage('')} />
  ) : (
    <Home onOpen={setSelectedPage} />
  )

  return (
    <>
      {currentPage}
      {showScarePopup ? <ScarePopup onClose={() => setShowScarePopup(false)} /> : null}
    </>
  )
}

export default App
