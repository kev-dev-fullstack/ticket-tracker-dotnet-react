import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type Ticket = {
  id: number
  title: string
  customer: string
  priority: 'Hög' | 'Normal' | 'Låg'
  status: 'Nya' | 'Pågår' | 'Klart'
}

const sampleTickets: Ticket[] = [
  { id: 1042, title: 'Kan inte logga in efter lösenordsbyte', customer: 'Alva Berg', priority: 'Hög', status: 'Nya' },
  { id: 1041, title: 'Exporten saknar kolumnen för team', customer: 'Noah Lind', priority: 'Normal', status: 'Nya' },
  { id: 1038, title: 'Uppdatera fakturaadress', customer: 'Mira Ek', priority: 'Normal', status: 'Pågår' },
  { id: 1035, title: 'Webhook återkopplar 404', customer: 'Elias Holm', priority: 'Låg', status: 'Klart' },
]

function App() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [isLoading, setLoading] = useState(true)
  const [apiError, setApiError] = useState('')
  const [isSaving, setSaving] = useState(false)
  const [isComposerOpen, setComposerOpen] = useState(false)
  const [title, setTitle] = useState('')

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL ?? 'http://localhost:5180'}/api/tickets`)
      .then((response) => {
        if (!response.ok) throw new Error('API-fel')
        return response.json() as Promise<Ticket[]>
      })
      .then(setTickets)
      .catch(() => {
        setTickets(sampleTickets)
        setApiError('API:t är inte anslutet. Visar exempeldata.')
      })
      .finally(() => setLoading(false))
  }, [])

  async function addTicket(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!title.trim()) return
    setSaving(true)
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL ?? 'http://localhost:5180'}/api/tickets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim() }),
      })
      if (!response.ok) throw new Error('Kunde inte skapa ärendet')
      const ticket = await response.json() as Ticket
      setTickets((current) => [ticket, ...current])
      setApiError('')
    } catch {
      setApiError('Kunde inte spara ärendet. Kontrollera att API:t körs.')
      return
    } finally {
      setSaving(false)
    }
    setTitle('')
    setComposerOpen(false)
  }

  const columns: Ticket['status'][] = ['Nya', 'Pågår', 'Klart']

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">M</span><span>mitt</span></div>
        <p className="workspace-label">ARBETSYTA</p>
        <nav>
          <a className="nav-item active" href="#overview"><span>◈</span> Översikt</a>
          <a className="nav-item" href="#tickets"><span>▱</span> Alla ärenden <b>12</b></a>
          <a className="nav-item" href="#customers"><span>◎</span> Kunder</a>
          <a className="nav-item" href="#reports"><span>⌁</span> Rapporter</a>
        </nav>
        <div className="sidebar-bottom"><p className="workspace-label">DITT TEAM</p><div className="team"><span className="avatar small">AK</span><span>Anna Karlsson</span><span className="online-dot" /></div><div className="team"><span className="avatar small orange">JL</span><span>Johan Lind</span></div></div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar"><div><p className="eyebrow">ONSDAG 19 AUGUSTI 2026</p><h1>God morgon, Anna <span>✦</span></h1></div><div className="top-actions"><button className="icon-button" aria-label="Sök">⌕</button><button className="notification" aria-label="Notiser">♢<i /></button><span className="avatar">AK</span></div></header>

        <section className="stats-grid" aria-label="Översikt">
          <article className="stat-card"><span className="stat-label">ÖPPNA ÄRENDEN</span><strong>{isLoading ? '...' : tickets.filter((ticket) => ticket.status !== 'Klart').length}</strong><span className="trend up">↑ 8% <small>den här veckan</small></span></article>
          <article className="stat-card highlighted"><span className="stat-label">SNITTSVARSTID</span><strong>2h 14m</strong><span className="trend up">↓ 14% <small>mot förra veckan</small></span></article>
          <article className="stat-card"><span className="stat-label">LÖSTA ÄRENDEN</span><strong>48</strong><span className="trend neutral">+ 6 <small>den här veckan</small></span></article>
        </section>

        <section className="board-section" id="tickets">
          <div className="section-heading"><div><p className="eyebrow">INKORG</p><h2>Ärenden <span className="count-pill">{tickets.length}</span></h2></div><button className="primary-button" onClick={() => setComposerOpen(true)}><span>＋</span> Nytt ärende</button></div>
          {apiError && <p className="api-message" role="status">{apiError}</p>}
          <div className="board">{columns.map((column) => <div className="column" key={column}><div className="column-heading"><h3>{column}</h3><span>{tickets.filter((ticket) => ticket.status === column).length}</span><button aria-label={`Fler alternativ för ${column}`}>···</button></div>{tickets.filter((ticket) => ticket.status === column).map((ticket) => <article className="ticket" key={ticket.id}><div className="ticket-top"><span className={`priority ${ticket.priority.toLowerCase()}`}>{ticket.priority}</span><span className="ticket-id">#{ticket.id}</span></div><h4>{ticket.title}</h4><div className="ticket-footer"><span className="customer-avatar">{ticket.customer.split(' ').map((part) => part[0]).join('')}</span><span>{ticket.customer}</span><span className="ticket-arrow">↗</span></div></article>)}</div>)}</div>
        </section>
      </main>

      {isComposerOpen && <div className="modal-backdrop" onClick={() => setComposerOpen(false)}><form className="composer" onSubmit={addTicket} onClick={(event) => event.stopPropagation()}><div className="section-heading"><div><p className="eyebrow">NYTT ÄRENDE</p><h2>Vad behöver göras?</h2></div><button type="button" className="close-button" onClick={() => setComposerOpen(false)}>×</button></div><label htmlFor="ticket-title">Rubrik</label><input id="ticket-title" autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Beskriv ärendet kort" /><button className="primary-button" type="submit" disabled={isSaving}>{isSaving ? 'Sparar...' : 'Skapa ärende'}</button></form></div>}
    </div>
  )
}

export default App
