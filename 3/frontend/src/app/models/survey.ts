/*
 * Author: Fahim Arsad Nafis
 * Link: https://www.linkedin.com/in/fahim-arsad/
 * SWE 642 - Assignment 3
 *
 * What a survey looks like when it comes from the backend, plus the choices for the
 * checkboxes, radio buttons and dropdown.
 */

export type InterestSource = 'FRIENDS' | 'TELEVISION' | 'INTERNET' | 'OTHER';
export type Recommendation = 'VERY_LIKELY' | 'LIKELY' | 'UNLIKELY';

export interface Survey {
  id?: number;
  firstName: string;
  lastName: string;
  streetAddress: string;
  city: string;
  state: string;
  zip: string;
  telephone: string;
  email: string;
  surveyDate: string;
  likedMost: string[];
  interestSource: InterestSource | null;
  recommendation: Recommendation | null;
  comments: string;
  createdAt?: string;
}

export const LIKED_OPTIONS = ['students', 'location', 'campus', 'atmosphere', 'dorm rooms', 'sports'];

export const INTEREST_SOURCES: { value: InterestSource; label: string }[] = [
  { value: 'FRIENDS', label: 'Friends' },
  { value: 'TELEVISION', label: 'Television' },
  { value: 'INTERNET', label: 'Internet' },
  { value: 'OTHER', label: 'Other' }
];

export const RECOMMENDATIONS: { value: Recommendation; label: string }[] = [
  { value: 'VERY_LIKELY', label: 'Very Likely' },
  { value: 'LIKELY', label: 'Likely' },
  { value: 'UNLIKELY', label: 'Unlikely' }
];

export function labelFor<T>(options: { value: T; label: string }[], value: T | null): string {
  return options.find(option => option.value === value)?.label ?? '-';
}
