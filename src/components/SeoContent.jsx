export function SeoContent() {
  return (
    <section className="section seo-section" id="about" aria-labelledby="about-title">
      <div className="container narrow">
        <h2 id="about-title">About ExpCalc career calculators</h2>
        <div className="prose">
          <h3>What is ExpCalc?</h3>
          <p>
            ExpCalc is a free set of career and employment calculators. Use it to calculate years of
            experience, find a work anniversary date, measure a salary increase percentage, estimate a
            last working day after resignation, or total employment gaps between jobs.
          </p>

          <h3>Work experience calculator</h3>
          <p>
            Enter each employer’s joining and last working dates. Both days count for that job. Overlapping
            periods are merged so shared days are not double-counted. Current roles use Present and today’s
            local date. Example: a job from 1 Jan 2020 to 31 Dec 2020 is 1 year (366 days in a leap year).
          </p>
          <p>
            <a href="#tool-experience">Open the work experience calculator</a>
          </p>

          <h3>Work anniversary calculator</h3>
          <p>
            Service time is the calendar period from joining date to the calculation date. The next
            anniversary uses the same month and day, with 29 February joiners mapped to 28 February in
            non-leap years. Days remaining never go negative.
          </p>
          <p>
            <a href="#tool-anniversary">Open the work anniversary calculator</a>
          </p>

          <h3>Salary increment calculator</h3>
          <p>
            Choose increment by amount or by percentage. Amount mode adds the raise to your current salary
            (for example 80,000 + 8,000 = 88,000). Percentage mode applies the raise percent (for example
            80,000 + 20% = 96,000). Currency is for formatting only. ExpCalc does not convert between
            currencies.
          </p>
          <p>
            <a href="#tool-salary">Open the salary increment calculator</a>
          </p>

          <h3>Notice period calculator</h3>
          <p>
            The resignation date is day 0. The estimated last working day is the date after the notice
            length in calendar days. Public holidays and contracts can change the real date; this is not
            legal advice.
          </p>
          <p>
            <a href="#tool-notice">Open the notice period calculator</a>
          </p>

          <h3>Career gap calculator</h3>
          <p>
            A gap is the time after one job ends and before the next starts. Consecutive jobs have no gap.
            Overlaps are reported instead of a negative gap. The total is the sum of individual gaps, which
            is not always the same as one continuous timeline when history is incomplete.
          </p>
          <p>
            <a href="#tool-gap">Open the career gap calculator</a>
          </p>

          <h3 id="privacy">Privacy</h3>
          <p>
            Calculator inputs are processed in your browser and are not stored by ExpCalc. Theme preference
            may be saved in local storage so the light or dark look persists. There is no account and no
            server-side storage of employment or salary values.
          </p>
        </div>
      </div>
    </section>
  )
}
