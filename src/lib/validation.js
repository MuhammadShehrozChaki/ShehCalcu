import { parseISODate } from './experience.js'

const EARLIEST_YEAR = 1950

export function validateCompany(company, today) {
  const errors = {}
  const name = company.company.trim()

  if (!name) {
    errors.company = 'Please enter the company or employer name.'
  } else if (name.length > 100) {
    errors.company = 'Please use 100 characters or fewer for the company name.'
  }

  const doj = company.doj ? parseISODate(company.doj) : null
  if (!company.doj) {
    errors.doj = 'Please enter a joining date.'
  } else if (!doj) {
    errors.doj = 'Please enter a valid joining date.'
  } else if (doj.getFullYear() < EARLIEST_YEAR) {
    errors.doj = 'Please enter a joining date in 1950 or later.'
  } else if (doj > today) {
    errors.doj = 'Joining date cannot be in the future.'
  }

  if (!company.present) {
    const lwd = company.lwd ? parseISODate(company.lwd) : null
    if (!company.lwd) {
      errors.lwd = 'Please enter a last working date, or select Present.'
    } else if (!lwd) {
      errors.lwd = 'Please enter a valid last working date.'
    } else if (lwd > today) {
      errors.lwd = 'Last working date cannot be in the future.'
    } else if (doj && lwd < doj) {
      errors.lwd = 'Last working date cannot be earlier than the joining date.'
    }
  }

  return errors
}

export function validateCompanies(companies, today) {
  return companies.map((company) => validateCompany(company, today))
}

export function hasErrors(errorList) {
  return errorList.some((errors) => Object.keys(errors).length > 0)
}
