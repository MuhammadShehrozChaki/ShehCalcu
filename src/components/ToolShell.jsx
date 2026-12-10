export function ToolShell({ tool, icon, children, active = true }) {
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
          <h2 id={active ? 'active-tool-title' : undefined}>{tool.title}</h2>
          <p>{tool.description}</p>
        </div>
      </header>
      <div className="tool-main">{children}</div>
    </section>
  )
}
