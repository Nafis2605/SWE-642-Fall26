/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Runs before every test file. It adds the extra checks from jest-dom, like
 * toBeInTheDocument, and fills in a browser function the test page doesn't have.
 */

import '@testing-library/jest-dom/vitest';

// the survey form scrolls to the first error, but the fake test page can't scroll
Element.prototype.scrollIntoView = () => {};
