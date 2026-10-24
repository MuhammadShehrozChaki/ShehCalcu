import { IconCheck } from './Icons.jsx'

export function ToolShell({ tool, icon, children, active = true, asideArt = null }) {
  return (
    <section
      className="section active-tool-section"
      id={active ? 'active-tool' : tool.hash}
      aria-labelledby={active ? 'active-tool-title' : undefined}
      hidden={!active}
      aria-hidden={active ? undefined : true}
      inert={active ? undefined : true}
    >
      <div className="container">
        <div className="active-tool-card">
          <aside className="tool-aside">
            <span className="card-icon" aria-hidden="true">
              {icon}
            </span>
            <h2 id={active ? 'active-tool-title' : undefined}>{tool.title}</h2>
            <p>{tool.description}</p>
            <ul className="tool-feature-list">
              {tool.features.map((feature) => (
                <li key={feature}>
                  <span className="benefit-icon" aria-hidden="true">
                    <IconCheck size={12} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            {asideArt}
          </aside>
          <div className="tool-main">{children}</div>
        </div>
      </div>
    </section>
  )
}
