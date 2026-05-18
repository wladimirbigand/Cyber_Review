import InlineText from '../UI/InlineText.jsx'
import { Lightbulb } from 'lucide-react'
import Tooltip from '../UI/Tooltip.jsx'

function Block({ block }) {
  if (block.type === 'paragraph') {
    return (
      <p className="text-cyber-text leading-relaxed">
        <InlineText text={block.text} bold={block.bold} tooltips={block.tooltips} />
      </p>
    )
  }

  if (block.type === 'list') {
    return (
      <div>
        {block.title && (
          <h4 className="font-semibold text-cyber-text mb-2.5">{block.title}</h4>
        )}
        <ul className="space-y-2">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-2.5 text-cyber-text leading-relaxed">
              <span className="text-cyber-primary mt-2 shrink-0">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyber-primary" />
              </span>
              <span>
                <InlineText text={item} bold={block.bold} tooltips={block.tooltips} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  if (block.type === 'definitionList') {
    return (
      <div>
        {block.title && (
          <h4 className="font-semibold text-cyber-text mb-3">{block.title}</h4>
        )}
        <dl className="space-y-3">
          {block.items.map((it, i) => (
            <div key={i} className="bg-cyber-bg border border-cyber-border rounded-xl p-4">
              <dt className="font-semibold text-cyber-text flex items-center flex-wrap">
                <span className="highlight-term">{it.term}</span>
                {it.tooltip && <Tooltip tip={it.tooltip} />}
              </dt>
              <dd className="text-cyber-textSoft mt-1 text-sm leading-relaxed">
                {it.def}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    )
  }

  if (block.type === 'concept') {
    return (
      <div className="concept-block">
        {block.title && (
          <div className="flex items-center gap-2 text-cyber-primary text-sm font-semibold mb-2 uppercase tracking-wider">
            <Lightbulb size={14} />
            {block.title}
          </div>
        )}
        <p className="text-cyber-darkText leading-relaxed">
          <InlineText text={block.text} bold={block.bold} tooltips={block.tooltips} />
        </p>
      </div>
    )
  }

  return null
}

export default function StepContent({ step }) {
  return (
    <div className="space-y-5">
      {step.blocks.map((b, i) => (
        <Block key={i} block={b} />
      ))}
    </div>
  )
}
