import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <h1 style={{ fontSize: 18, margin: 0, marginBottom: 8 }}>Dashboard</h1>
        <nav>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li>
              <Link href="/chat">Chat</Link>
            </li>
          </ul>
        </nav>
      </aside>
      <div className="content">
        <header className="header">
          <div>Welcome</div>
        </header>
        <main className="main" style={{ alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <h2>Milestone 1.2</h2>
            <p>Chat UI with conversation history</p>
            <p>
              Go to{' '}
              <Link href="/chat">
                Chat
              </Link>
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}
