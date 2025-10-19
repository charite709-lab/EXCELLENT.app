export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="layout">
      <aside className="sidebar">
        <h1 style={{ fontSize: 18, margin: 0, marginBottom: 8 }}>Dashboard</h1>
        <nav>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li>
              <a href="/chat">Chat</a>
            </li>
          </ul>
        </nav>
      </aside>
      <div className="content">
        <header className="header">
          <div>Chat</div>
        </header>
        <main className="main">{children}</main>
      </div>
    </div>
  )
}
