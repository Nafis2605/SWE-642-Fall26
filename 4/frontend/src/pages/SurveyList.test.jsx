/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Tests for the survey list: showing the rows from the backend and deleting a survey. The API
 * calls are replaced with fakes so no backend is needed.
 */

import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import SurveyList from './SurveyList.jsx';
import { deleteSurvey, getSurveys } from '../api/surveys.js';

vi.mock('../api/surveys.js');

const surveys = [
  {
    id: 1, firstName: 'Emily', lastName: 'Carter', email: 'emily.carter@example.com', surveyDate: '2026-11-20',
    likedMost: ['students', 'campus'], interestSource: 'FRIENDS', recommendation: 'VERY_LIKELY'
  },
  {
    id: 2, firstName: 'Daniel', lastName: 'Kim', email: 'daniel.kim@example.com', surveyDate: '2026-11-22',
    likedMost: [], interestSource: null, recommendation: null
  }
];

function renderList() {
  render(
    <MemoryRouter>
      <SurveyList />
    </MemoryRouter>
  );
}

describe('SurveyList', () => {
  it('shows a row for each survey', async () => {
    getSurveys.mockResolvedValue(surveys);
    renderList();

    expect(await screen.findByText('Emily Carter')).toBeInTheDocument();
    expect(screen.getByText('Daniel Kim')).toBeInTheDocument();
    expect(screen.getByText('Very Likely')).toBeInTheDocument();
    expect(screen.getByText('Nov 20, 2026')).toBeInTheDocument();
    expect(screen.getByText('2 surveys')).toBeInTheDocument();
  });

  it('deletes a survey after the user confirms', async () => {
    getSurveys.mockResolvedValue(surveys);
    deleteSurvey.mockResolvedValue(null);
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    renderList();

    await screen.findByText('Emily Carter');
    fireEvent.click(screen.getAllByRole('button', { name: 'Delete' })[0]);

    expect(await screen.findByText('Survey #1 from Emily Carter was deleted.')).toBeInTheDocument();
    expect(deleteSurvey).toHaveBeenCalledWith(1);
    expect(screen.queryByText('Emily Carter')).not.toBeInTheDocument();
  });
});
