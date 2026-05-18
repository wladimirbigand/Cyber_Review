import Tooltip from './Tooltip.jsx'

// Render a string with optional bold-highlighted terms and inline tooltips.
// - bold: array of substrings to render in bold
// - tooltips: [{ term, tip }] — wraps the first occurrence of `term` and appends a Tooltip icon.
export default function InlineText({ text, bold = [], tooltips = [] }) {
  // Tokenize text into [{ text, opts }]
  // 1) split by bold matches
  // 2) within each segment, split by tooltip terms (first occurrence each)
  const segments = []

  // Build a regex for bold + tooltip terms
  const terms = [
    ...bold.map((b) => ({ kind: 'bold', term: b })),
    ...tooltips.map((t) => ({ kind: 'tip', term: t.term, tip: t.tip })),
  ]

  if (!terms.length) {
    return <>{text}</>
  }

  // Escape regex
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const sorted = [...terms].sort((a, b) => b.term.length - a.term.length)
  const regex = new RegExp(`(${sorted.map((t) => esc(t.term)).join('|')})`, 'g')

  let lastIndex = 0
  const usedTips = new Set()
  const matches = [...text.matchAll(regex)]

  matches.forEach((m, idx) => {
    const start = m.index
    const end = start + m[0].length
    if (start > lastIndex) {
      segments.push({ text: text.slice(lastIndex, start), kind: 'plain' })
    }
    // Determine kind: prefer tooltip if available and not used, otherwise bold
    const tip = tooltips.find((t) => t.term === m[0] && !usedTips.has(t.term))
    if (tip) {
      usedTips.add(tip.term)
      segments.push({ text: m[0], kind: 'tip', tip: tip.tip, isBold: bold.includes(m[0]) })
    } else if (bold.includes(m[0])) {
      segments.push({ text: m[0], kind: 'bold' })
    } else {
      segments.push({ text: m[0], kind: 'plain' })
    }
    lastIndex = end
  })
  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex), kind: 'plain' })
  }

  return (
    <>
      {segments.map((seg, i) => {
        if (seg.kind === 'tip') {
          return (
            <span key={i} className={seg.isBold ? 'font-semibold text-cyber-text' : ''}>
              <span className="highlight-term">{seg.text}</span>
              <Tooltip tip={seg.tip} />
            </span>
          )
        }
        if (seg.kind === 'bold') {
          return <strong key={i} className="font-semibold text-cyber-text">{seg.text}</strong>
        }
        return <span key={i}>{seg.text}</span>
      })}
    </>
  )
}
