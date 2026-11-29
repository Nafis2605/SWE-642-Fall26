/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * All calls to the survey REST API, made with the Fetch API. The pages import these functions
 * instead of calling fetch themselves.
 */

const API_URL = 'http://localhost:8080/api/surveys';

// Sends a request to the backend and gives back the JSON, or throws an Error with a message
// the page can show to the user.
async function request(url, options = {}) {
  let response;
  try {
    response = await fetch(url, options);
  } catch {
    // fetch only fails like this when the server can't be reached at all
    throw new Error('Could not reach the server. Make sure the backend is running on port 8080.');
  }

  if (!response.ok) {
    // the backend sends {"message": ...} and, for bad data, {"errors": {field: message}}
    const body = await response.json().catch(() => ({}));
    if (body.errors) {
      throw new Error(Object.values(body.errors).join('. '));
    }
    throw new Error(body.message || 'Something went wrong. Please try again.');
  }

  // DELETE answers 204 No Content, so there is no JSON to read
  return response.status === 204 ? null : response.json();
}

// POST and PUT send the survey as JSON in the request body
function jsonOptions(method, survey) {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(survey)
  };
}

// Every function returns a Promise. A page waits for it with await inside try/catch,
// where Angular would subscribe to an Observable.

// GET /api/surveys - every saved survey
export function getSurveys() {
  return request(API_URL);
}

// GET /api/surveys/{id} - one survey, used by the edit page
export function getSurvey(id) {
  return request(`${API_URL}/${id}`);
}

// POST /api/surveys - saves a new survey and returns it with its new id
export function createSurvey(survey) {
  return request(API_URL, jsonOptions('POST', survey));
}

// PUT /api/surveys/{id} - saves the changes to an existing survey
export function updateSurvey(id, survey) {
  return request(`${API_URL}/${id}`, jsonOptions('PUT', survey));
}

// DELETE /api/surveys/{id} - removes a survey
export function deleteSurvey(id) {
  return request(`${API_URL}/${id}`, { method: 'DELETE' });
}
