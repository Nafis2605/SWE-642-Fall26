/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Tests for the survey form: the error messages on an empty submit, and sending a filled-in
 * survey. The API calls are replaced with fakes so no backend is needed.
 */

import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import SurveyForm from './SurveyForm.jsx';
import { createSurvey } from '../api/surveys.js';

vi.mock('../api/surveys.js');

function renderForm() {
  render(
    <MemoryRouter>
      <SurveyForm />
    </MemoryRouter>
  );
}

function type(label, value) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

describe('SurveyForm', () => {
  it('shows the errors and sends nothing when the form is empty', () => {
    renderForm();
    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

    expect(screen.getByText('First name is required')).toBeInTheDocument();
    expect(screen.getByText('Email is required')).toBeInTheDocument();
    expect(createSurvey).not.toHaveBeenCalled();
  });

  it('sends a filled-in survey and shows the thank-you message', async () => {
    createSurvey.mockResolvedValue({ id: 4, firstName: 'Maria', surveyDate: '2026-11-29' });
    renderForm();

    type('First Name', 'Maria');
    type('Last Name', 'Lopez');
    type('Street Address', '10 Main St');
    type('City', 'Arlington');
    type('State', 'va');
    type('Zip', '22201');
    type('Telephone Number', '571-555-0101');
    type('E-mail', 'maria.lopez@gmail.com');
    fireEvent.click(screen.getByLabelText('campus'));
    fireEvent.click(screen.getByRole('button', { name: 'Submit' }));

    // findBy waits for the thank-you card, because saving happens asynchronously
    expect(await screen.findByText('Thank you, Maria!')).toBeInTheDocument();
    expect(createSurvey).toHaveBeenCalledWith(
      expect.objectContaining({ firstName: 'Maria', state: 'VA', likedMost: ['campus'] })
    );
  });
});
