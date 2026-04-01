export default function PrankMeter({ active, progress }) {
  const statusLabel = active
    ? 'Injecting premium nonsense into the network...'
    : progress === 100
      ? 'Scan complete. Ready for reveal.'
      : 'Idle. Waiting for dramatic timing.'

  return (
    <div className="meter-wrap" aria-live="polite">
      <div className="meter-track">
        <div
          className="meter-fill"
          style={{ width: `${progress}%` }}
          role="progressbar"
          aria-label="Fake prank scan progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        />
      </div>
      <p className="meter-copy">
        <span>{statusLabel}</span>
        <strong>{progress}%</strong>
      </p>
    </div>
  )
}
