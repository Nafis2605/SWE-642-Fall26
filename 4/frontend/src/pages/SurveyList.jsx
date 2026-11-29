/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * The page that lists every saved survey. For now it only shows the heading; the table is
 * added in the next steps.
 */

import { useEffect } from 'react';

function SurveyList() {
  useEffect(() => {
    document.title = 'All Surveys - GMU';
  }, []);

  return (
    <header className="page-header-box">
      <h1>All Surveys</h1>
    </header>
  );
}

export default SurveyList;
