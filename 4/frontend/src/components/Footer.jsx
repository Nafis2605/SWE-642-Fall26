/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Footer shown at the bottom of every page with the author name and the department.
 */

function Footer() {
  return (
    <footer className="site-footer bg-gmu-green text-white text-center py-3">
      <p className="mb-1 fw-semibold">
        Author: <a href="https://www.linkedin.com/in/fahim-arsad/" target="_blank" rel="noopener">Fahim Arsad Nafis</a>
      </p>
      <p className="mb-0">Department of Computer Science, George Mason University, Fairfax, VA</p>
    </footer>
  );
}

export default Footer;
