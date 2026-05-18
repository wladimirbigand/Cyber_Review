import { Outlet, Link } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-cyber-bg text-cyber-text">
      <header className="bg-white border-b border-cyber-border no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-cyber-primary text-white flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <ShieldCheck size={20} strokeWidth={2.2} />
            </div>
            <div className="leading-tight">
              <div className="font-bold text-cyber-text text-lg">Cyber Review</div>
              <div className="text-xs text-cyber-textSoft -mt-0.5">Révisions Cybersécurité — BTS SIO</div>
            </div>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-cyber-border no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 text-center text-xs text-cyber-textSoft">
          Cyber Review · Outil de révisions BTS SIO · Données conservées localement (localStorage)
        </div>
      </footer>
    </div>
  )
}
