/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Root component of the React app. It shows the navbar and footer on every page and picks
 * which page to show in between based on the address in the browser.
 */

import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import SurveyForm from './pages/SurveyForm.jsx';
import SurveyList from './pages/SurveyList.jsx';

function App() {
  return (
    <>
      <Navbar />

      <main className="container flex-grow-1 pb-4">
        {/* Same idea as the route list in Angular: each path shows one page component.
            The edit page reuses the survey form, and :id is read inside it with useParams.
            The different keys make React start a fresh form when going between "new" and "edit". */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/survey" element={<SurveyForm key="new" />} />
          <Route path="/surveys" element={<SurveyList />} />
          <Route path="/surveys/:id/edit" element={<SurveyForm key="edit" />} />
          {/* any other address goes back to the home page */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
