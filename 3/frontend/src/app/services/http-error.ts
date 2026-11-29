import { HttpErrorResponse } from '@angular/common/http';

// turns a failed request into a short message for the page
export function describeError(err: HttpErrorResponse): string {
  if (err.status === 0) {
    return 'Could not reach the server. Make sure the backend is running on port 8080.';
  }
  const fieldErrors = err.error?.errors;
  if (fieldErrors) {
    return Object.values(fieldErrors).join('. ');
  }
  return err.error?.message ?? 'Something went wrong. Please try again.';
}
