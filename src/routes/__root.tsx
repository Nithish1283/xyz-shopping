import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { Header } from '../components/Header.js'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'XYZ Shopping Management System',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full bg-zinc-50 dark:bg-zinc-950">
      <head>
        <HeadContent />
      </head>
      <body className="flex min-h-full flex-col font-sans text-zinc-900 dark:text-zinc-50 antialiased">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Scripts />
      </body>
    </html>
  )
}
