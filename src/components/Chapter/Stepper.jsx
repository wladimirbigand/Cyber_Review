import { Check } from 'lucide-react'

export default function Stepper({ steps, current, hasQuiz = true }) {
  const total = steps.length + (hasQuiz ? 1 : 0)
  return (
    <div className="flex items-center gap-1.5 w-full">
      {Array.from({ length: total }).map((_, i) => {
        const isQuiz = hasQuiz && i === total - 1
        const isCurrent = i === current
        const isDone = i < current
        return (
          <div key={i} className="flex-1 flex items-center gap-1.5">
            <div
              className={[
                'h-2 flex-1 rounded-full transition-all duration-300',
                isDone ? 'bg-cyber-primary' :
                isCurrent ? 'bg-cyber-primary' :
                isQuiz ? 'bg-cyber-accent/20' : 'bg-cyber-border',
              ].join(' ')}
            />
            {isCurrent && (
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shadow-sm ${isQuiz ? 'bg-cyber-accent text-white' : 'bg-cyber-primary text-white'}`}>
                {isQuiz ? 'Q' : i + 1}
              </div>
            )}
            {isDone && (
              <div className="w-6 h-6 rounded-full flex items-center justify-center bg-cyber-success text-white shadow-sm">
                <Check size={13} strokeWidth={3} />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
