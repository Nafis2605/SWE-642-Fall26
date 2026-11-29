/*
 * Author: Fahim Arsad Nafis
 * Link: https://www.linkedin.com/in/fahim-arsad/
 * SWE 642 - Assignment 3
 *
 * Tests for the survey list: the rows, the empty and error messages, deleting, and the
 * message after an update.
 */

import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { SurveyList } from './survey-list';
import { NoticeService } from '../../services/notice.service';

const API = 'http://localhost:8080/api/surveys';

describe('SurveyList', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurveyList],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should show a row for each survey', async () => {
    const fixture = TestBed.createComponent(SurveyList);
    http.expectOne(API).flush([
      {
        id: 1, firstName: 'John', lastName: 'Smith', email: 'jsmith@example.com', surveyDate: '2026-11-28',
        likedMost: ['students', 'campus'], interestSource: 'FRIENDS', recommendation: 'VERY_LIKELY'
      },
      {
        id: 2, firstName: 'Maria', lastName: 'Lopez', email: 'mlopez@example.com', surveyDate: '2026-11-27',
        likedMost: [], interestSource: null, recommendation: null
      }
    ]);
    await fixture.whenStable();

    const rows = (fixture.nativeElement as HTMLElement).querySelectorAll('tbody tr');
    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain('John Smith');
    expect(rows[0].textContent).toContain('students, campus');
    expect(rows[0].textContent).toContain('Very Likely');
    expect(rows[1].textContent).toContain('-');
  });

  it('should show a message when there are no surveys', async () => {
    const fixture = TestBed.createComponent(SurveyList);
    http.expectOne(API).flush([]);
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.textContent).toContain('No surveys have been submitted yet.');
    expect(page.querySelector('a[href="/survey"]')).toBeTruthy();
  });

  it('should show an error when the server cannot be reached', async () => {
    const fixture = TestBed.createComponent(SurveyList);
    http.expectOne(API).error(new ProgressEvent('error'), { status: 0 });
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelector('.alert-danger')?.textContent)
      .toContain('Could not reach the server');
  });

  it('should delete a survey after the user confirms', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const fixture = TestBed.createComponent(SurveyList);
    http.expectOne(API).flush([{ id: 1, firstName: 'John', lastName: 'Smith', email: 'jsmith@example.com', likedMost: [] }]);
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('.btn-outline-danger')!.click();
    const req = http.expectOne(`${API}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null, { status: 204, statusText: 'No Content' });
    await fixture.whenStable();

    expect(page.querySelectorAll('tbody tr').length).toBe(0);
    expect(page.textContent).toContain('Survey #1 from John Smith was deleted.');
  });

  it('should not delete anything when the user cancels', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false);
    const fixture = TestBed.createComponent(SurveyList);
    http.expectOne(API).flush([{ id: 1, firstName: 'John', lastName: 'Smith', email: 'jsmith@example.com', likedMost: [] }]);
    await fixture.whenStable();

    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('.btn-outline-danger')!.click();

    http.expectNone(`${API}/1`);
    expect((fixture.nativeElement as HTMLElement).querySelectorAll('tbody tr').length).toBe(1);
  });

  it('should show the message left by the edit page only once', async () => {
    TestBed.inject(NoticeService).set('Survey #1 was updated.');
    const fixture = TestBed.createComponent(SurveyList);
    http.expectOne(API).flush([]);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Survey #1 was updated.');

    const again = TestBed.createComponent(SurveyList);
    http.expectOne(API).flush([]);
    await again.whenStable();
    expect((again.nativeElement as HTMLElement).textContent).not.toContain('was updated');
  });
});
