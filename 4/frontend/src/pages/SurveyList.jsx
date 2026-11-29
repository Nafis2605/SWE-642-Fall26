/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Shows every saved survey in a table. It loads the surveys from the backend when the page
 * opens and shows a message while loading, when the list is empty, or when something fails.
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSurveys } from '../api/surveys.js';
import { INTEREST_SOURCES, RECOMMENDATIONS, formatDate, labelFor } from '../survey.js';

function SurveyList() {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0); // goes up by one each time "Try again" is clicked

  useEffect(() => {
    document.title = 'All Surveys - GMU';
  }, []);

  // Fetches the surveys when the page opens. In Angular this was ngOnInit calling the
  // service and subscribing to the result. Because "attempt" is in the list at the end,
  // React runs this again whenever "Try again" changes it.
  useEffect(() => {
    getSurveys()
      .then(data => {
        setSurveys(data);
        setError('');
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [attempt]);

  function retry() {
    setLoading(true);
    setAttempt(attempt + 1);
  }

  // Picks what goes inside the card: a loading line, an error, an empty message or the table.
  let content;
  if (loading) {
    content = <p className="mb-0">Loading surveys...</p>;
  } else if (error) {
    content = (
      <>
        <div className="alert alert-danger" role="alert">{error}</div>
        <button type="button" className="btn gmu-btn" onClick={retry}>Try again</button>
      </>
    );
  } else if (surveys.length === 0) {
    content = (
      <>
        <p>No surveys have been submitted yet.</p>
        <Link className="btn gmu-btn" to="/survey">Take the survey</Link>
      </>
    );
  } else {
    content = (
      <>
        <p>{surveys.length} {surveys.length === 1 ? 'survey' : 'surveys'}</p>

        <div className="table-responsive">
          <table className="table table-striped align-middle survey-table mb-0">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Name</th>
                <th scope="col">E-mail</th>
                <th scope="col">Survey Date</th>
                <th scope="col">Liked Most</th>
                <th scope="col">Interest</th>
                <th scope="col">Recommendation</th>
              </tr>
            </thead>
            <tbody>
              {/* one row per survey; "key" lets React tell the rows apart when the list changes */}
              {surveys.map(survey => {
                const [emailUser, emailDomain] = survey.email.split('@');
                return (
                  <tr key={survey.id}>
                    <td>{survey.id}</td>
                    <td className="text-nowrap">{survey.firstName} {survey.lastName}</td>
                    {/* lets a long e-mail wrap after the @ instead of widening the table */}
                    <td>{emailUser}@<wbr />{emailDomain}</td>
                    <td className="text-nowrap">{formatDate(survey.surveyDate, 'short')}</td>
                    <td className="text-capitalize">
                      {survey.likedMost.length ? survey.likedMost.join(', ') : '-'}
                    </td>
                    <td>{labelFor(INTEREST_SOURCES, survey.interestSource)}</td>
                    <td>{labelFor(RECOMMENDATIONS, survey.recommendation)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </>
    );
  }

  return (
    <>
      <header className="page-header-box">
        <h1>All Surveys</h1>
        <p className="mb-0">Every campus visit survey submitted so far</p>
      </header>

      <div className="card shadow-sm mb-5">
        <div className="card-body">{content}</div>
      </div>
    </>
  );
}

export default SurveyList;
