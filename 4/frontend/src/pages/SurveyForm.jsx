/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * The student survey page. For now it only shows the heading; the form itself is added in the
 * next steps. The same page is used for editing a saved survey.
 */

import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

function SurveyForm() {
  // On /surveys/4/edit, useParams gives { id: '4' }. On /survey there is no id.
  const { id } = useParams();

  useEffect(() => {
    document.title = id ? 'Edit Survey - GMU' : 'Take the Survey - GMU';
  }, [id]);

  return (
    <header className="page-header-box">
      <h1>{id ? `Edit Survey #${id}` : 'Student Survey'}</h1>
    </header>
  );
}

export default SurveyForm;
