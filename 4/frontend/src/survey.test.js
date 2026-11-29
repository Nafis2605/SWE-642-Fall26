/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Tests for the survey helpers: the validation rules, the date format and the answer labels.
 */

import { RECOMMENDATIONS, emptySurvey, formatDate, labelFor, validateSurvey } from './survey.js';

describe('survey helpers', () => {
  // an empty form should flag every required text box (the date is already filled in)
  it('requires the text boxes', () => {
    const errors = validateSurvey(emptySurvey());
    expect(Object.keys(errors)).toEqual([
      'firstName', 'lastName', 'streetAddress', 'city', 'state', 'zip', 'telephone', 'email'
    ]);
  });

  // wrong formats get the same messages as the backend
  it('checks the formats', () => {
    const survey = {
      ...emptySurvey(),
      firstName: 'Maria', lastName: 'Lopez', streetAddress: '10 Main St', city: 'Arlington',
      state: 'V1', zip: '2203', telephone: '7035551234', email: 'maria@'
    };
    expect(validateSurvey(survey)).toEqual({
      state: 'State must be 2 letters, like VA',
      zip: 'Zip must be 5 digits, like 22030',
      telephone: 'Telephone must look like 703-555-1234',
      email: 'Email is not valid'
    });

    const fixed = { ...survey, state: 'VA', zip: '22201', telephone: '703-555-0101', email: 'maria@gmail.com' };
    expect(validateSurvey(fixed)).toEqual({});
  });

  it('formats dates and labels', () => {
    expect(formatDate('2026-11-29')).toBe('November 29, 2026');
    expect(formatDate('2026-11-29', 'short')).toBe('Nov 29, 2026');
    expect(labelFor(RECOMMENDATIONS, 'VERY_LIKELY')).toBe('Very Likely');
    expect(labelFor(RECOMMENDATIONS, null)).toBe('-');
  });
});
