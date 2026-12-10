import { useContext } from 'react'
import { PageToolContext } from '../lib/useToolRoute.js'

export function ToolShell({ tool, icon, children, active = true }) {
  const pageToolId = useContext(PageToolContext)
  const Heading = active && pageToolId === tool.id ? 'h1' : 'h2'
  return (
    <section
      className="tool-panel"
      id={active ? 'active-tool' : tool.hash}
      aria-labelledby={active ? 'active-tool-title' : undefined}
      hidden={!active}
      aria-hidden={active ? undefined : true}
      inert={active ? undefined : true}
    >
      <header className="tool-head">
        <span className="tool-head-icon" aria-hidden="true">
          {icon}
        </span>
        <div>
          <Heading id={active ? 'active-tool-title' : undefined}>{tool.title}</Heading>
          <p>{tool.description}</p>
        </div>
      </header>
      <div className="tool-main">{children}</div>
    </section>
  )
}
