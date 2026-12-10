import { site } from './site.js'

/**
 * One search page per calculator. Titles and slugs use the words people type
 * into Google ("gpa calculator", "cgpa to percentage", "notice period calculator").
 * `about` is the explanation shown under that calculator on its own page.
 */
export const toolSeo = {
  experience: {
    slug: 'work-experience-calculator',
    title: 'Work Experience Calculator: Total Years and Months',
    description:
      'Calculate total work experience from your joining and leaving dates. Add several jobs, count current roles, and get years, months and days. Free.',
    about: [
      'Enter each employer’s joining and last working dates. Both days count for that job. Overlapping periods are merged so shared days are not double-counted. Current roles use Present and today’s local date.',
      'Example: a job from 1 Jan 2020 to 31 Dec 2020 is 1 year (366 days in a leap year). Use the total for a CV, a job application or an experience certificate.',
    ],
  },
  anniversary: {
    slug: 'work-anniversary-calculator',
    title: 'Work Anniversary Calculator: Years of Service',
    description:
      'Find your years of service with a company, the date of your next work anniversary, and how many days are left. Enter a joining date to start.',
    about: [
      'Service time is the calendar period from the joining date to the calculation date. The next anniversary uses the same month and day, with 29 February joiners mapped to 28 February in non-leap years. Days remaining never go negative.',
    ],
  },
  salary: {
    slug: 'salary-increment-calculator',
    title: 'Salary Increment Calculator: Raise and Percentage',
    description:
      'Work out a new salary after an increment, by amount or by percent, and see the raise as a percentage of your current pay. Monthly or yearly.',
    about: [
      'Choose increment by amount or by percentage. Amount mode adds the raise to your current salary (for example 80,000 + 8,000 = 88,000). Percentage mode applies the raise percent (for example 80,000 + 20% = 96,000).',
      `Currency is for formatting only. ${site.name} does not convert between currencies.`,
    ],
  },
  notice: {
    slug: 'notice-period-calculator',
    title: 'Notice Period Calculator: Last Working Day',
    description:
      'Find your last working day from the resignation date and the notice period in days, weeks or months. See the date and the weekday it falls on.',
    about: [
      'The resignation date is day 0. The estimated last working day is the date after the notice length in calendar days. Public holidays and contracts can change the real date; this is not legal advice.',
    ],
  },
  gap: {
    slug: 'career-gap-calculator',
    title: 'Career Gap Calculator: Time Between Jobs',
    description:
      'Measure the gap between jobs in years, months and days. Add several job changes to see each employment gap and the total time out of work.',
    about: [
      'A gap is the time after one job ends and before the next starts. Consecutive jobs have no gap. Overlaps are reported instead of a negative gap.',
      'The total is the sum of individual gaps, which is not always the same as one continuous timeline when history is incomplete.',
    ],
  },
  decimal: {
    slug: 'experience-in-decimal-years',
    title: 'Experience in Decimal Years Calculator',
    description:
      'Convert years and months of experience to decimal years for a CV or job form, such as 3 years 6 months to 3.5 years, or convert decimal years back.',
    about: [
      'Job forms and CVs often ask for experience as one number. Months count as twelfths of a year, so 3 years 6 months is 3.50 years and 4.75 years is 4 years 9 months.',
    ],
  },
  age: {
    slug: 'age-calculator-for-jobs',
    title: 'Age Calculator for Jobs: Check the Age Limit',
    description:
      'Calculate your exact age on a job closing date and check it against the minimum and maximum age limit. See if you are eligible and by how much.',
    about: [
      'Job adverts set an age limit on a fixed date, usually the closing date for applications. Enter your date of birth and that date to see your exact age in years, months, and days.',
      'With a minimum and maximum age, the tool shows whether you are within the limit and by how much you are over or short. A maximum of 30 means not older than exactly 30 years on that date.',
    ],
  },
  workdays: {
    slug: 'working-days-calculator',
    title: 'Working Days Calculator Between Two Dates',
    description:
      'Count working days between two dates, leaving out weekends and holidays. Choose a Saturday-Sunday or Friday-Saturday weekend. Both dates count.',
    about: [
      'Both the start and end date count. Choose a Saturday and Sunday weekend, a Friday and Saturday weekend, or a single weekend day, then subtract any holidays that fall on working days.',
      'Example: Monday 7 Dec to Sunday 13 Dec 2026 is 7 days, of which 5 are working days.',
    ],
  },
  'salary-convert': {
    slug: 'salary-converter',
    title: 'Salary Converter: Hourly, Monthly and Yearly Pay',
    description:
      'Convert pay between hourly, daily, weekly, monthly and annual salary. Set your own hours and days per week to see what a salary is worth per hour.',
    about: [
      'Enter pay for one period and see it as hourly, daily, weekly, monthly, and annual. A year is 52 weeks and 12 months, and hourly pay uses your own hours per week.',
      'Example: 6,000 a month at 40 hours a week is 72,000 a year, about 34.62 an hour.',
    ],
  },
  cgpa: {
    slug: 'cgpa-to-percentage',
    title: 'CGPA to Percentage Calculator: 4, 5 and 10 Scale',
    description:
      'Convert CGPA to percentage on a 4, 5 or 10 point scale, including the CBSE 9.5 formula. Use it for job forms and admissions that ask for marks.',
    about: [
      'Universities publish their own conversion rules, so check your transcript first. Without one, the plain ratio is CGPA divided by the scale, times 100: 3.2 out of 4 is 80%.',
      'CBSE results on a 10-point scale use CGPA × 9.5, so 8.6 is 81.7%.',
    ],
  },
  date: {
    slug: 'date-calculator',
    title: 'Date Calculator: Days Between Dates',
    description:
      'Count the days, weeks, months and years between two dates, or add and subtract days, weeks, months and years from a date. Shows the day of the week.',
    about: [
      'Days between two dates do not count the end date unless you tick the option, so 1 Jan to 2 Jan is 1 day.',
      'Adding months keeps the same day of the month, or the last day of a shorter month: 31 Jan plus 1 month is 28 Feb.',
    ],
  },
  time: {
    slug: 'time-calculator',
    title: 'Time Calculator: Hours Between Two Times',
    description:
      'Calculate the hours and minutes between two times, take off an unpaid break, and get decimal hours for a timesheet. Works for night shifts too.',
    about: [
      'Enter a start and end time and an unpaid break to see hours worked, in hours and minutes and as decimal hours for a timesheet.',
      'An end time earlier than the start counts as the next day, so a night shift from 10:00 PM to 6:00 AM is 8 hours.',
    ],
  },
  gpa: {
    slug: 'gpa-calculator',
    title: 'GPA Calculator: Semester GPA and CGPA',
    description:
      'Calculate semester GPA from credit hours and grades on a 4.0 scale, then add your current CGPA to see the new cumulative CGPA. Free, no sign-up.',
    about: [
      'Semester GPA is the sum of grade points times credit hours, divided by total credit hours. Letter grades use the common 4.0 table (A is 4.00, B+ is 3.33, B is 3.00).',
      'Universities differ, so you can type the points from your transcript instead. Add your current CGPA and credit hours to see the new CGPA.',
    ],
  },
  percentage: {
    slug: 'percentage-calculator',
    title: 'Percentage Calculator: Marks to Percentage',
    description:
      'Turn obtained and total marks into a percentage, find a percent of any number, or work out the percent increase or decrease between two values.',
    about: [
      'Marks mode divides obtained marks by total marks: 873 out of 1100 is 79.36%.',
      'You can also find a percent of a number (15% of 80,000 is 12,000) or the percent change between two values (80,000 to 92,000 is a 15% increase).',
    ],
  },
}

export const pageTitle = (title) => `${title} | ${site.name}`

export function toolPath(id) {
  return `/${toolSeo[id].slug}/`
}

export function toolIdFromPath(pathname) {
  const match = /^\/([a-z0-9-]+)\/?$/.exec(pathname || '')
  if (!match) return null
  return Object.keys(toolSeo).find((id) => toolSeo[id].slug === match[1]) || null
}
