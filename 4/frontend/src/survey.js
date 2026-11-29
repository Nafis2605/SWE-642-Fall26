/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Everything about the survey data that the pages share: the answer choices, an empty survey,
 * the validation rules and a date formatter.
 */

// The checkbox values are saved exactly like this in the database.
export const LIKED_OPTIONS = ['students', 'location', 'campus', 'atmosphere', 'dorm rooms', 'sports'];

// "value" is what the backend expects, "label" is what the user sees.
export const INTEREST_SOURCES = [
  { value: 'FRIENDS', label: 'Friends' },
  { value: 'TELEVISION', label: 'Television' },
  { value: 'INTERNET', label: 'Internet' },
  { value: 'OTHER', label: 'Other' }
];

export const RECOMMENDATIONS = [
  { value: 'VERY_LIKELY', label: 'Very Likely' },
  { value: 'LIKELY', label: 'Likely' },
  { value: 'UNLIKELY', label: 'Unlikely' }
];

// A blank survey for a new form. The date starts as today, in the yyyy-mm-dd format a date input needs.
export function emptySurvey() {
  return {
    firstName: '',
    lastName: '',
    streetAddress: '',
    city: '',
    state: '',
    zip: '',
    telephone: '',
    email: '',
    surveyDate: new Date().toLocaleDateString('en-CA'),
    likedMost: [],
    interestSource: '',
    recommendation: '',
    comments: ''
  };
}

// Checks the answers and returns { fieldName: message } for every problem.
// An empty object means the survey is fine. The rules and messages match the backend.
export function validateSurvey(survey) {
  const errors = {};
  const blank = value => !value || !value.trim();

  if (blank(survey.firstName)) errors.firstName = 'First name is required';
  if (blank(survey.lastName)) errors.lastName = 'Last name is required';
  if (blank(survey.streetAddress)) errors.streetAddress = 'Street address is required';
  if (blank(survey.city)) errors.city = 'City is required';

  if (blank(survey.state)) errors.state = 'State is required';
  else if (!/^[A-Za-z]{2}$/.test(survey.state)) errors.state = 'State must be 2 letters, like VA';

  if (blank(survey.zip)) errors.zip = 'Zip is required';
  else if (!/^\d{5}(-\d{4})?$/.test(survey.zip)) errors.zip = 'Zip must be 5 digits, like 22030';

  if (blank(survey.telephone)) errors.telephone = 'Telephone is required';
  else if (!/^\d{3}-\d{3}-\d{4}$/.test(survey.telephone)) errors.telephone = 'Telephone must look like 703-555-1234';

  if (blank(survey.email)) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(survey.email)) errors.email = 'Email is not valid';

  if (!survey.surveyDate) errors.surveyDate = 'Survey date is required';

  return errors;
}

// Turns "2026-11-29" into "November 29, 2026", or "Nov 29, 2026" with month 'short'.
// The date is built from its parts so the time zone can't move it to the day before.
export function formatDate(dateString, month = 'long') {
  const [year, monthNumber, day] = dateString.split('-').map(Number);
  return new Date(year, monthNumber - 1, day).toLocaleDateString('en-US', {
    year: 'numeric',
    month,
    day: 'numeric'
  });
}

// Finds the label for a saved value, e.g. 'VERY_LIKELY' becomes 'Very Likely'.
// Shows '-' when the question was left unanswered.
export function labelFor(options, value) {
  const match = options.find(option => option.value === value);
  return match ? match.label : '-';
}

// Copies a survey from the backend into the shape the form uses. Unanswered questions come
// back as null, but the form inputs need an empty string instead.
export function toFormValues(saved) {
  return {
    firstName: saved.firstName,
    lastName: saved.lastName,
    streetAddress: saved.streetAddress,
    city: saved.city,
    state: saved.state,
    zip: saved.zip,
    telephone: saved.telephone,
    email: saved.email,
    surveyDate: saved.surveyDate,
    likedMost: saved.likedMost || [],
    interestSource: saved.interestSource || '',
    recommendation: saved.recommendation || '',
    comments: saved.comments || ''
  };
}
