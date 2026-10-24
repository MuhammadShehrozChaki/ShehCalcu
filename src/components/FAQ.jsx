import { useState } from 'react'
import { faqItems } from '../content/faq.js'
import { IconArrow, IconHelp, IconPlus } from './Icons.jsx'

const PREVIEW = 5

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? faqItems : faqItems.slice(0, PREVIEW)

  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="faq-intro">
          <h2 id="faq-title">Frequently Asked Questions</h2>
          <p>Answers about work experience, anniversaries, salary changes, notice periods, and career gaps.</p>
          {!showAll && faqItems.length > PREVIEW ? (
            <button type="button" className="btn btn-secondary" onClick={() => setShowAll(true)}>
              View All FAQs
              <IconArrow size={16} />
            </button>
          ) : null}
        </div>

        <div className="faq-card">
          <div className="section-heading">
            <p className="faq-card-title">
              <span className="heading-icon" aria-hidden="true">
                <IconHelp />
              </span>
              Common questions
            </p>
          </div>
          <div className="faq-list">
            {visible.map((item, index) => {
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
