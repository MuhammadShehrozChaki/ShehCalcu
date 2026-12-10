export function SeoContent() {
  return (
    <section className="section seo-section" id="about" aria-labelledby="about-title">
      <div className="container narrow">
        <h2 id="about-title">About CalcRoom career calculators</h2>
        <div className="prose">
          <h3>What is CalcRoom?</h3>
          <p>
            CalcRoom is a free set of career and employment calculators. Use it to calculate years of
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
            80,000 + 20% = 96,000). Currency is for formatting only. CalcRoom does not convert between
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

          <h3>Experience in decimal years</h3>
          <p>
            Job forms and CVs often ask for experience as one number. Months count as twelfths of a year,
            so 3 years 6 months is 3.50 years and 4.75 years is 4 years 9 months.
          </p>
          <p>
            <a href="#tool-decimal">Open the decimal experience converter</a>
          </p>

          <h3>Age calculator for jobs</h3>
          <p>
            Job adverts set an age limit on a fixed date, usually the closing date for applications. Enter
            your date of birth and that date to see your exact age in years, months, and days. With a
            minimum and maximum age, the tool shows whether you are within the limit and by how much you
            are over or short. A maximum of 30 means not older than exactly 30 years on that date.
          </p>
          <p>
            <a href="#tool-age">Open the age calculator</a>
          </p>

          <h3>Working days calculator</h3>
          <p>
            Both the start and end date count. Choose a Saturday and Sunday weekend, a Friday and Saturday
            weekend, or a single weekend day, then subtract any holidays that fall on working days.
            Example: Monday 7 Dec to Sunday 13 Dec 2026 is 7 days, of which 5 are working days.
          </p>
          <p>
            <a href="#tool-workdays">Open the working days calculator</a>
          </p>

          <h3>Salary converter</h3>
          <p>
            Enter pay for one period and see it as hourly, daily, weekly, monthly, and annual. A year is 52
            weeks and 12 months, and hourly pay uses your own hours per week. Example: 6,000 a month at 40
            hours a week is 72,000 a year, about 34.62 an hour.
          </p>
          <p>
            <a href="#tool-salary-convert">Open the salary converter</a>
          </p>

          <h3>CGPA to percentage</h3>
          <p>
            Universities publish their own conversion rules, so check your transcript first. Without one,
            the plain ratio is CGPA divided by the scale, times 100: 3.2 out of 4 is 80%. CBSE results on a
            10-point scale use CGPA × 9.5, so 8.6 is 81.7%.
          </p>
          <p>
            <a href="#tool-cgpa">Open the CGPA to percentage converter</a>
          </p>

          <h3>Date calculator</h3>
          <p>
            Days between two dates do not count the end date unless you tick the option, so 1 Jan to 2 Jan
            is 1 day. Adding months keeps the same day of the month, or the last day of a shorter month:
            31 Jan plus 1 month is 28 Feb.
          </p>
          <p>
            <a href="#tool-date">Open the date calculator</a>
          </p>

          <h3>Time calculator</h3>
          <p>
            Enter a start and end time and an unpaid break to see hours worked, in hours and minutes and as
            decimal hours for a timesheet. An end time earlier than the start counts as the next day, so a
            night shift from 10:00 PM to 6:00 AM is 8 hours.
          </p>
          <p>
            <a href="#tool-time">Open the time calculator</a>
          </p>

          <h3>GPA calculator</h3>
          <p>
            Semester GPA is the sum of grade points times credit hours, divided by total credit hours. Letter
            grades use the common 4.0 table (A is 4.00, B+ is 3.33, B is 3.00). Universities differ, so you
            can type the points from your transcript instead. Add your current CGPA and credit hours to see
            the new CGPA.
          </p>
          <p>
            <a href="#tool-gpa">Open the GPA calculator</a>
          </p>

          <h3>Percentage calculator</h3>
          <p>
            Marks mode divides obtained marks by total marks: 873 out of 1100 is 79.36%. You can also find a
            percent of a number (15% of 80,000 is 12,000) or the percent change between two values (80,000
            to 92,000 is a 15% increase).
          </p>
          <p>
            <a href="#tool-percentage">Open the percentage calculator</a>
          </p>

          <h3 id="privacy">Privacy</h3>
          <p>
            Calculator inputs are processed in your browser and are not stored by CalcRoom. Theme preference
            may be saved in local storage so the light or dark look persists. There is no account and no
            server-side storage of employment or salary values.
          </p>
        </div>
      </div>
    </section>
  )
}
