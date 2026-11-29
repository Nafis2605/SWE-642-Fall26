/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * The student survey form. It checks the answers, sends the survey to the backend and shows a
 * thank-you message once it is saved. On /surveys/:id/edit it loads a saved survey and updates it.
 */

import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import TextField from '../components/TextField.jsx';
import { createSurvey, getSurvey, updateSurvey } from '../api/surveys.js';
import {
  INTEREST_SOURCES,
  LIKED_OPTIONS,
  RECOMMENDATIONS,
  emptySurvey,
  formatDate,
  toFormValues,
  validateSurvey
} from '../survey.js';

function SurveyForm() {
  // On /surveys/4/edit, useParams gives { id: '4' }. On /survey there is no id.
  const { id } = useParams();
  const navigate = useNavigate();

  // All the answers live in one state object. Every input shows its value from here
  // and writes back to it on change, which makes them "controlled components".
  const [survey, setSurvey] = useState(emptySurvey());
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false); // errors only show after the first Submit
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(null);           // the survey the server sent back
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(Boolean(id)); // only the edit page has something to load
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    document.title = id ? 'Edit Survey - GMU' : 'Take the Survey - GMU';
  }, [id]);

  // On the edit page, load the saved survey and put its answers into the form.
  // In Angular this happened in the constructor after reading the id from the route.
  useEffect(() => {
    if (!id) return;
    getSurvey(id)
      .then(saved => setSurvey(toFormValues(saved)))
      .catch(err => setLoadError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  // Updates the state and redraws the form. In Angular, [(ngModel)] or formControlName did this for us.
  function changeAnswers(changes) {
    const next = { ...survey, ...changes };
    setSurvey(next);
    if (submitted) {
      setErrors(validateSurvey(next)); // an error goes away as soon as the field is fixed
    }
  }

  // Works for every text box, the radio buttons, the dropdown and the text area,
  // because each input has a "name" that matches a field in the survey.
  function handleChange(event) {
    changeAnswers({ [event.target.name]: event.target.value });
  }

  function toggleLiked(option) {
    const likedMost = survey.likedMost.includes(option)
      ? survey.likedMost.filter(item => item !== option)
      : [...survey.likedMost, option];
    changeAnswers({ likedMost });
  }

  async function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page

    const found = validateSurvey(survey);
    setSubmitted(true);
    setErrors(found);
    const firstProblem = Object.keys(found)[0];
    if (firstProblem) {
      // jump to the first field that needs fixing
      const field = document.getElementById(firstProblem);
      field.scrollIntoView({ block: 'center' });
      field.focus({ preventScroll: true });
      return;
    }

    setSaving(true);
    setServerError('');
    const answers = {
      ...survey,
      state: survey.state.toUpperCase(),
      // the backend expects null when no radio button or dropdown option is picked
      interestSource: survey.interestSource || null,
      recommendation: survey.recommendation || null
    };
    try {
      if (id) {
        // editing: save with PUT and go back to the list, passing a message along
        await updateSurvey(id, answers);
        navigate('/surveys', { state: { notice: `Survey #${id} was updated.` } });
      } else {
        setSaved(await createSurvey(answers));
      }
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function startOver() {
    setSurvey(emptySurvey());
    setErrors({});
    setSubmitted(false);
    setSaved(null);
  }

  // After a successful save the form is swapped for the acknowledgement.
  if (saved) {
    return (
      <>
        <header className="page-header-box">
          <h1>Student Survey</h1>
          <p className="mb-0">Tell us about your campus visit to George Mason University</p>
        </header>
        <div className="card shadow-sm mb-5">
          <div className="card-body">
            <h2>Thank you, {saved.firstName}!</h2>
            <p>Your survey was received on {formatDate(saved.surveyDate)} and saved as survey #{saved.id}.
              We appreciate you taking the time to tell us about your visit.</p>
            <button type="button" className="btn gmu-btn me-2" onClick={startOver}>Take another survey</button>
            <Link className="btn btn-outline-secondary me-2" to="/surveys">View all surveys</Link>
            <Link className="btn btn-outline-secondary" to="/">Home</Link>
          </div>
        </div>
      </>
    );
  }

  const header = (
    <header className="page-header-box">
      <h1>{id ? `Edit Survey #${id}` : 'Student Survey'}</h1>
      <p className="mb-0">
        {id ? 'Update the answers and save your changes' : 'Tell us about your campus visit to George Mason University'}
      </p>
    </header>
  );

  if (loading) {
    return (
      <>
        {header}
        <div className="card shadow-sm mb-5"><div className="card-body">Loading survey...</div></div>
      </>
    );
  }

  if (loadError) {
    return (
      <>
        {header}
        <div className="card shadow-sm mb-5">
          <div className="card-body">
            <div className="alert alert-danger" role="alert">{loadError}</div>
            <Link className="btn gmu-btn" to="/surveys">Back to all surveys</Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {header}

      <div className="card shadow-sm mb-5">
        <div className="card-body">
          <p>Fields marked with <span className="required"></span> are required.</p>

          <form onSubmit={handleSubmit} noValidate>
            <h2>Your Information</h2>

            <div className="row g-3 mb-4">
              <TextField className="col-md-6" label="First Name" name="firstName" value={survey.firstName}
                         error={errors.firstName} onChange={handleChange} autoComplete="given-name" />
              <TextField className="col-md-6" label="Last Name" name="lastName" value={survey.lastName}
                         error={errors.lastName} onChange={handleChange} autoComplete="family-name" />
              <TextField className="col-12" label="Street Address" name="streetAddress" value={survey.streetAddress}
                         error={errors.streetAddress} onChange={handleChange} autoComplete="street-address"
                         placeholder="e.g. 4400 University Dr" />
              <TextField className="col-md-5" label="City" name="city" value={survey.city}
                         error={errors.city} onChange={handleChange} autoComplete="address-level2" />
              <TextField className="col-md-3" label="State" name="state" value={survey.state}
                         error={errors.state} onChange={handleChange} autoComplete="address-level1"
                         maxLength={2} placeholder="e.g. VA" />
              <TextField className="col-md-4" label="Zip" name="zip" value={survey.zip}
                         error={errors.zip} onChange={handleChange} autoComplete="postal-code"
                         inputMode="numeric" placeholder="e.g. 22030" />
              <TextField className="col-md-6" label="Telephone Number" name="telephone" value={survey.telephone}
                         error={errors.telephone} onChange={handleChange} type="tel" autoComplete="tel"
                         placeholder="e.g. 703-555-1234" />
              <TextField className="col-md-6" label="E-mail" name="email" value={survey.email}
                         error={errors.email} onChange={handleChange} type="email" autoComplete="email"
                         placeholder="e.g. jdoe@example.com" />
              <TextField className="col-md-6" label="Date of Survey" name="surveyDate" value={survey.surveyDate}
                         error={errors.surveyDate} onChange={handleChange} type="date" />
            </div>

            <h2>Your Visit</h2>

            <div className="row g-4 mb-4">
              <fieldset className="col-md-6">
                <legend>What did you like most about the campus?</legend>
                {/* map() draws one checkbox per option; "key" helps React keep track of each one */}
                {LIKED_OPTIONS.map((option, index) => (
                  <div className="form-check" key={option}>
                    <input className="form-check-input" type="checkbox" id={`liked-${index}`}
                           checked={survey.likedMost.includes(option)} onChange={() => toggleLiked(option)} />
                    <label className="form-check-label text-capitalize" htmlFor={`liked-${index}`}>{option}</label>
                  </div>
                ))}
              </fieldset>

              <fieldset className="col-md-6">
                <legend>How did you become interested in the university?</legend>
                {INTEREST_SOURCES.map(source => (
                  <div className="form-check" key={source.value}>
                    <input className="form-check-input" type="radio" id={`source-${source.value}`}
                           name="interestSource" value={source.value}
                           checked={survey.interestSource === source.value} onChange={handleChange} />
                    <label className="form-check-label" htmlFor={`source-${source.value}`}>{source.label}</label>
                  </div>
                ))}
              </fieldset>

              <div className="col-md-6">
                <label htmlFor="recommendation" className="form-label">
                  How likely are you to recommend this school to other prospective students?
                </label>
                <select id="recommendation" name="recommendation" className="form-select"
                        value={survey.recommendation} onChange={handleChange}>
                  <option value="">Choose one...</option>
                  {RECOMMENDATIONS.map(choice => (
                    <option key={choice.value} value={choice.value}>{choice.label}</option>
                  ))}
                </select>
              </div>

              <div className="col-12">
                <label htmlFor="comments" className="form-label">Additional Comments</label>
                <textarea id="comments" name="comments" className="form-control" rows={4} maxLength={2000}
                          placeholder="Anything else you'd like to share about your visit?"
                          value={survey.comments} onChange={handleChange} />
              </div>
            </div>

            {serverError && <div className="alert alert-danger" role="alert">{serverError}</div>}

            <button type="submit" className="btn gmu-btn me-2" disabled={saving}>
              {saving ? 'Saving...' : (id ? 'Save Changes' : 'Submit')}
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate(id ? '/surveys' : '/')}>Cancel</button>
          </form>
        </div>
      </div>
    </>
  );
}

export default SurveyForm;
