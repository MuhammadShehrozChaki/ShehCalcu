import { useState } from 'react'
import { faqItems } from '../content/faq.js'
import { IconHelp, IconPlus } from './Icons.jsx'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="faq-card">
          <div className="section-heading">
            <h2 id="faq-title">
              <span className="heading-icon" aria-hidden="true">
                <IconHelp />
              </span>
              Frequently Asked Questions
            </h2>
          </div>
          <div className="faq-list">
            {faqItems.map((item, index) => {
              const open = openIndex === index
              const panelId = `faq-panel-${index}`
              const buttonId = `faq-button-${index}`
              return (
                <div className={open ? 'faq-item is-open' : 'faq-item'} key={item.question}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(open ? null : index)}
                    >
                      <span>{item.question}</span>
                      <IconPlus />
                    </button>
                  </h3>
                  <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
