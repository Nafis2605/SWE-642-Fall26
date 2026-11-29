/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Root component of the React app. For now it only shows a heading; the navbar, footer and
 * pages are added in the next steps.
 */

// A React component is just a function that returns what should be on the screen.
// The HTML-like code below is JSX, so the markup and the logic live in the same file.
function App() {
  return (
    <main className="container py-4">
      <h1>Student Survey</h1>
    </main>
  );
}

export default App;
