import type { ReactNode } from "react"
import Navigation from "@/components/navigation"

/** Dark header for the inner pages: menu, large title, one line of introduction. */
export default function PageHeader({ current, title, children }: {
  current: string; title: ReactNode; children: ReactNode
}) {
  return (
    <>
      <Navigation current={current} />
      <header className="top head">
        <h1>{title}</h1>
        <p>{children}</p>
      </header>
    </>
  )
}
