import type { Metadata } from 'next'
import './globals.css'
import { SWRConfig } from 'swr'

export const metadata: Metadata = {
  title: 'Chat UI',
  description: 'Milestone 1.2 Chat UI with conversation history',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SWRConfig
          value={{
            fetcher: (resource, init) => fetch(resource, init).then((res) => res.json()),
            dedupingInterval: 1000,
          }}
        >
          {children}
        </SWRConfig>
      </body>
    </html>
  )
}
