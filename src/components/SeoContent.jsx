export function SeoContent() {
  return (
    <section className="section seo-section" id="about" aria-labelledby="about-title">
      <div className="container narrow">
        <h2 id="about-title">About this work experience calculator</h2>
        <div className="prose">
          <h3>What is a work experience calculator?</h3>
          <p>
            A work experience calculator adds up the time you have spent in paid work. You enter the date you
            joined each employer and the date you left. The page turns those dates into years, months, and days.
          </p>
          <p>
            People use this total on resumes, job applications, promotion reviews, and forms that ask for years
            of experience. Adding several jobs by hand is easy to get wrong, especially with a current role,
            a short month, or a leap year in the middle of a job.
          </p>

          <h3>How to calculate work experience</h3>
          <p>
            Experience for one job is the time from your date of joining to your last working date. Both days
            are included, because the day you joined and the day you left are part of that job.
          </p>
          <p>
            The result follows the calendar. A year is not forced into 365 days, and a month is not forced into
            30 days. February, leap days, and shorter or longer months come from the actual dates you enter.
            Beside the calendar total, you also see an approximate figure in decimal years and months, plus the
            exact number of days.
          </p>

          <h3>How multiple jobs are calculated</h3>
          <p>
            Add a row for every employer. Each job is measured on its own, then the jobs are combined into one
            total. Time between jobs is not counted. If you left a company on 31 January and joined the next one
            on 1 March, February is not included.
          </p>
          <p>
            The breakdown lists every company, the dates, and that job’s length, so you can check the result
            before you use it.
          </p>

          <h3>What if I am currently working?</h3>
          <p>
            Select Present if you still work there. You do not need a last working date. The calculator uses
            today’s date as the end of that job and shows the role as current. Calculate again later when you
            want the extra time included.
          </p>

          <h3>How overlapping jobs are handled</h3>
          <p>
            Some people work two jobs during the same months, or start a new job before the previous one ends.
            Those shared days are part of your experience once, not twice.
          </p>
          <p>
            For example, if one job runs from January 2020 through December 2022 and another runs from June 2021
            until today, the months from June 2021 through December 2022 are counted a single time. The total is
            the combined span of your employment dates. Each company still shows its own full length in the
            breakdown.
          </p>
          <p>
            Your employment information is processed in your browser and is not stored by this calculator. There
            is no account, and the dates you type are not sent to a server.
          </p>
          <p>
            <a href="#calculator">Back to the calculator</a>
          </p>
        </div>
      </div>
    </section>
  )
}
