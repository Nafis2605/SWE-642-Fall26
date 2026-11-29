/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Home page: a short welcome and two cards that link to the survey form and the list of
 * surveys.
 */

import { useEffect } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  // The empty [] means this runs once when the page opens, like ngOnInit in Angular.
  useEffect(() => {
    document.title = 'Student Survey - GMU';
  }, []);

  return (
    <>
      <header className="page-header-box">
        <h1>Campus Visit Survey</h1>
        <p className="mb-0">Department of Computer Science, George Mason University</p>
      </header>

      <p className="gmu-highlight mb-4">
        Thanks for visiting our campus. Tell us how your visit went, or look through the surveys sent in so far.
      </p>

      {/* Link changes the page without reloading the browser, like routerLink in Angular */}
      <div className="row g-4">
        <div className="col-md-6">
          <section className="card shadow-sm h-100">
            <div className="card-body d-flex flex-column">
              <h2>Student Survey</h2>
              <p>Fill out a short survey about your visit: what you liked most, how you heard about us and
                whether you would recommend the school.</p>
              <Link className="btn gmu-btn mt-auto align-self-start" to="/survey">Take the survey</Link>
            </div>
          </section>
        </div>
        <div className="col-md-6">
          <section className="card shadow-sm h-100">
            <div className="card-body d-flex flex-column">
              <h2>List All Surveys</h2>
              <p>See every survey that has been submitted. From the list you can update or delete a survey.</p>
              <Link className="btn gmu-btn mt-auto align-self-start" to="/surveys">View all surveys</Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

export default Home;
