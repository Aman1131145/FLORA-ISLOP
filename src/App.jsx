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

const popupVariantsByPage = {
  'critical-update': [
    {
      appName: 'Windows Update',
      title: 'Windows could not configure one or more system updates.',
      message: 'A required recovery checkpoint is missing, so the latest update package cannot be committed to this device.',
      detail: 'Error code: 0x800F0922    Module: Servicing Stack    Status: rollback pending',
      primaryLabel: 'Restart now',
      secondaryLabel: 'More details',
      icon: 'error'
    },
    {
      appName: 'Update Standalone Installer',
      title: 'The update does not apply to this computer.',
      message: 'The installer detected a partially reverted security patch and paused further system changes to avoid data loss.',
      detail: 'Error code: 0x80240017    Package: KB-1313    Action required: manual recovery',
      primaryLabel: 'Run troubleshooter',
      secondaryLabel: 'Cancel',
      icon: 'warning'
    },
    {
      appName: 'Windows Installer',
      title: 'Setup interrupted before critical patching was completed.',
      message: 'This system must restart to continue repair mode before any additional updates can be installed.',
      detail: 'Error code: 1603    Source: TrustedInstaller    Session: pending restart',
      primaryLabel: 'Repair now',
      secondaryLabel: 'Close',
      icon: 'error'
    }
  ],
  'ghost-cursor': [
    {
      appName: 'Remote Assistance',
      title: 'Another user may be controlling your mouse.',
      message: 'Windows detected pointer movement that does not match the active local input device on this workstation.',
      detail: 'Session ID: GH-02    Source: HID replay monitor    Access state: unknown operator',
      primaryLabel: 'Disconnect session',
      secondaryLabel: 'Ignore',
      icon: 'info'
    },
    {
      appName: 'Pointer Device Settings',
      title: 'A background process is sending pointer commands.',
      message: 'The current mouse position is being updated by a secondary control path while the primary device remains idle.',
      detail: 'Device event: synthetic movement    Policy: local override unavailable',
      primaryLabel: 'Open Device Manager',
      secondaryLabel: 'Later',
      icon: 'warning'
    },
    {
      appName: 'Windows Security',
      title: 'Untrusted cursor injection was blocked.',
      message: 'Windows Defender isolated a process after repeated attempts to move the pointer without foreground focus.',
      detail: 'Threat action: suspended    Category: input tampering    Severity: medium',
      primaryLabel: 'View protection history',
      secondaryLabel: 'Close',
      icon: 'shield'
    }
  ],
  'infinite-permissions': [
    {
      appName: 'User Account Control',
      title: 'Do you want to allow this app to make changes to your device?',
      message: 'The permission request cannot complete because approval is waiting for consent from the account currently under verification.',
      detail: 'Program location: C:\\Windows\\System32\\ConsentFlow.exe    Publisher: Microsoft Windows',
      primaryLabel: 'Yes',
      secondaryLabel: 'No',
      icon: 'shield'
    },
    {
      appName: 'Windows Security',
      title: 'Administrator approval required.',
      message: 'This action needs elevated access, but the current session is already waiting on another administrator approval request.',
      detail: 'Prompt state: recursive    Policy: SEC-778    Approval chain: unresolved',
      primaryLabel: 'Request access',
      secondaryLabel: 'Cancel',
      icon: 'warning'
    },
    {
      appName: 'Credential UI Broker',
      title: 'Your credentials could not be verified.',
      message: 'Windows cannot validate the requesting account until the current secure desktop prompt is dismissed.',
      detail: 'Authentication provider: password    Result: pending    Retry available',
      primaryLabel: 'Try again',
      secondaryLabel: 'Close',
      icon: 'error'
    }
  ],
  'broken-keyboard': [
    {
      appName: 'Keyboard Troubleshooter',
      title: 'Some keys may not respond correctly.',
      message: 'Windows found conflicting input signals across multiple keyboard rows and temporarily disabled fast repeat handling.',
      detail: 'Device status: degraded    Matrix rows: 3-6    Suggested action: recalibration',
      primaryLabel: 'Start diagnosis',
      secondaryLabel: 'Cancel',
      icon: 'warning'
    },
    {
      appName: 'Device Manager',
      title: 'Windows has stopped this device because it has reported problems.',
      message: 'The keyboard controller returned unstable scan data and has been placed into a limited compatibility mode.',
      detail: 'Code 43    Bus: HID Keyboard Device    Last good state: unavailable',
      primaryLabel: 'Scan for hardware changes',
      secondaryLabel: 'Close',
      icon: 'error'
    },
    {
      appName: 'Input Service',
      title: 'Phantom keystrokes were detected.',
      message: 'Windows observed repeated keypress events while no active hardware interrupt was present on the current device.',
      detail: 'Diagnostic branch: KEY-44    Event source: unknown    Capture mode: enabled',
      primaryLabel: 'Review events',
      secondaryLabel: 'Ignore',
      icon: 'info'
    }
  ],
  'infinite-loading': [
    {
      appName: 'Microsoft Edge WebView2',
      title: 'This content is taking longer than expected to load.',
      message: 'The current task entered a persistent loading state and has not returned a ready signal within the expected timeout.',
      detail: 'Status: waiting for response    Task ID: BREW-09    Retry policy: automatic',
      primaryLabel: 'Refresh',
      secondaryLabel: 'Cancel',
      icon: 'info'
    },
    {
      appName: 'Task Host Window',
      title: 'Background task is still running.',
      message: 'A pending process continues to report progress without completing and may prevent this session from advancing.',
      detail: 'Task type: spinner service    Status: alive    Timeout: exceeded',
      primaryLabel: 'End task',
      secondaryLabel: 'Wait',
      icon: 'warning'
    },
    {
      appName: 'Sync Center',
      title: 'Windows is still trying to complete this request.',
      message: 'The system is receiving activity from the loader but no completion marker has been written back to the interface.',
      detail: 'Queue state: active    Latency: indefinite    User action: optional',
      primaryLabel: 'Check status',
      secondaryLabel: 'Close',
      icon: 'info'
    }
  ],
  'meeting-mood': [
    {
      appName: 'Focus Assist',
      title: 'Attention alerts are interrupting your current session.',
      message: 'Windows detected repeated spikes in meeting noise and recommends muting nonessential notifications immediately.',
      detail: 'Focus profile: meeting    Stress reading: elevated    Recommendation: reduce interruptions',
      primaryLabel: 'Turn on Focus Assist',
      secondaryLabel: 'Not now',
      icon: 'info'
    },
    {
      appName: 'Audio Endpoint Builder',
      title: 'Microphone input may be overloading speech processing.',
      message: 'A sustained increase in room intensity is causing voice analysis and live captions to return unstable results.',
      detail: 'Audio level: above safe range    Model: M-88    Response: degraded',
      primaryLabel: 'Reduce input level',
      secondaryLabel: 'Ignore',
      icon: 'warning'
    },
    {
      appName: 'Teams Meeting Add-in',
      title: 'Your meeting environment may be affecting collaboration tools.',
      message: 'Windows noticed abnormal sentiment drift and temporarily lowered confidence in suggested follow-up actions.',
      detail: 'Signal source: room analysis    Confidence: low    Sync status: unstable',
      primaryLabel: 'Review suggestions',
      secondaryLabel: 'Close',
      icon: 'error'
    }
  ],
  'oracle-deploy': [
    {
      appName: 'Windows PowerShell',
      title: 'The script completed with errors.',
      message: 'A release command reported a nonzero exit state after rollback artifacts were detected in the destination environment.',
      detail: 'Exit code: 1    Host: production    Rollback marker: present',
      primaryLabel: 'Show details',
      secondaryLabel: 'Close',
      icon: 'error'
    },
    {
      appName: 'Terminal',
      title: 'The operation was canceled by a protection rule.',
      message: 'A deployment check blocked completion after the current output matched a known incident pattern.',
      detail: 'Rule source: ORC-404    Pipeline state: halted    Approval required: yes',
      primaryLabel: 'Retry as admin',
      secondaryLabel: 'Cancel',
      icon: 'shield'
    },
    {
      appName: 'Event Viewer',
      title: 'Application rollback event logged.',
      message: 'Windows recorded a final-stage failure while the release process was writing changes to the active environment.',
      detail: 'Event ID: 7001    Channel: Deployment    Severity: critical',
      primaryLabel: 'Open logs',
      secondaryLabel: 'Dismiss',
      icon: 'warning'
    }
  ],
  'time-vault': [
    {
      appName: 'Date and Time',
      title: 'Your system clock may be out of sync.',
      message: 'Windows detected a mismatch between the local countdown timer and the current network time provider.',
      detail: 'Clock drift: 00:01:00    Source: time.windows.com    Action: resync recommended',
      primaryLabel: 'Sync now',
      secondaryLabel: 'Cancel',
      icon: 'warning'
    },
    {
      appName: 'Time Service',
      title: 'The time provider returned inconsistent data.',
      message: 'The current session received conflicting timeline updates and suspended automatic correction until the next poll.',
      detail: 'Provider: w32time    State: uncertain    Vault node: TV-11',
      primaryLabel: 'Restart service',
      secondaryLabel: 'Close',
      icon: 'error'
    },
    {
      appName: 'Task Scheduler',
      title: 'A scheduled task started at an unexpected time.',
      message: 'Windows observed a timer event fire before its registered trigger, which may indicate clock drift on this machine.',
      detail: 'Task state: premature launch    Trigger source: timeline controller    Review: recommended',
      primaryLabel: 'Open scheduler',
      secondaryLabel: 'Ignore',
      icon: 'info'
    }
  ]
}

const defaultPopupVariants = [
  {
    appName: 'Windows',
    title: 'This application encountered an unexpected problem.',
    message: 'The active prank page reported an unstable runtime state and may not continue correctly.',
    detail: 'Status: unknown    Action: user acknowledgement required',
    primaryLabel: 'OK',
    secondaryLabel: 'Cancel',
    icon: 'error'
  }
]

function ensureVisitorSeed() {
  const storageKey = 'flora-visitor-seed'
  const existingSeed = window.localStorage.getItem(storageKey)

  if (existingSeed) {
    return existingSeed
  }

  const newSeed = `${Math.random().toString(36).slice(2)}-${Date.now().toString(36)}`
  window.localStorage.setItem(storageKey, newSeed)
  return newSeed
}

function hashString(value) {
  let hash = 0

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index)
    hash |= 0
  }

  return Math.abs(hash)
}

function getPopupForVisitor(pageId, visitorSeed) {
  const variants = popupVariantsByPage[pageId] ?? defaultPopupVariants
  const variantIndex = hashString(`${visitorSeed}:${pageId}`) % variants.length
  return variants[variantIndex]
}

function getGhostImageForVisitor(pageId, visitorSeed) {
  const imageIndex = hashString(`ghost:${visitorSeed}:${pageId}`) % ghostImages.length
  return ghostImages[imageIndex] ?? ''
}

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

function ScarePopup({ pageId, visitorSeed, onClose }) {
  const popup = getPopupForVisitor(pageId, visitorSeed)
  const imageUrl = getGhostImageForVisitor(pageId, visitorSeed)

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
        <section className="ghost-error-window" aria-label={popup.title}>
          <header className="ghost-error-titlebar">
            <div className="ghost-error-title-meta">
              <span className={`ghost-error-caption-icon ghost-error-caption-icon-${popup.icon}`} aria-hidden="true" />
              <p className="ghost-error-app">{popup.appName}</p>
            </div>
            <button className="ghost-error-x" type="button" onClick={onClose} aria-label="Close popup">
              <span aria-hidden="true">x</span>
            </button>
          </header>

          <div className="ghost-error-body">
            <div className={`ghost-error-icon ghost-error-icon-${popup.icon}`} aria-hidden="true">
              <span>{popup.icon === 'info' ? 'i' : '!'}</span>
            </div>
            <div className="ghost-error-copy">
              <h2>{popup.title}</h2>
              <p className="ghost-error-message">{popup.message}</p>
              <p className="ghost-error-detail">{popup.detail}</p>
            </div>
          </div>

          <div className="ghost-error-actions">
            <button type="button" onClick={onClose}>
              {popup.primaryLabel}
            </button>
            <button className="ghost" type="button" onClick={onClose}>
              {popup.secondaryLabel}
            </button>
          </div>
        </section>
      </section>
    </div>
  )
}

function App() {
  const { selectedPage, setSelectedPage } = useSelectedPage()
  const [showScarePopup, setShowScarePopup] = useState(false)
  const [visitorSeed, setVisitorSeed] = useState('visitor')

  useEffect(() => {
    setVisitorSeed(ensureVisitorSeed())
  }, [])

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
      {showScarePopup ? (
        <ScarePopup pageId={selectedPage} visitorSeed={visitorSeed} onClose={() => setShowScarePopup(false)} />
      ) : null}
    </>
  )
}

export default App
