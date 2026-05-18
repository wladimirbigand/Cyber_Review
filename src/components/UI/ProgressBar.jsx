export default function ProgressBar({ value = 0, height = 'h-2', tone = 'primary' }) {
  const v = Math.max(0, Math.min(100, value))
  const bar = tone === 'success' ? 'bg-cyber-success' : 'bg-cyber-primary'
  return (
    <div className={`w-full ${height} bg-cyber-border rounded-full overflow-hidden`}>
      <div
        className={`${bar} h-full rounded-full transition-all duration-500 ease-out`}
        style={{ width: `${v}%` }}
      />
    </div>
  )
}
