/*
 * Author: Fahim Arsad Nafis
 * Link: https://www.linkedin.com/in/fahim-arsad/
 * SWE 642 - Assignment 3
 *
 * Tests for the survey form: validation, submitting a new survey, Cancel, and editing a
 * saved survey.
 */

import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute, Router, convertToParamMap, provideRouter } from '@angular/router';
import { SurveyForm } from './survey-form';
import { NoticeService } from '../../services/notice.service';

describe('SurveyForm', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurveyForm],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
    // jsdom has no scrolling, the form calls this on a failed submit
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => http.verify());

  it('should not send an empty survey and should show the errors', async () => {
    const fixture = TestBed.createComponent(SurveyForm);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    page.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    await fixture.whenStable();

    http.expectNone('http://localhost:8080/api/surveys');
    expect(page.querySelector('#firstName')?.classList).toContain('is-invalid');
    expect(page.textContent).toContain('First name is required');
  });

  it('should POST a valid survey and show the thank-you message', async () => {
    const fixture = TestBed.createComponent(SurveyForm);
    const form = fixture.componentInstance.form;
    form.patchValue({
      firstName: 'John',
      lastName: 'Smith',
      streetAddress: '4400 University Dr',
      city: 'Fairfax',
      state: 'va',
      zip: '22030',
      telephone: '703-555-1234',
      email: 'jsmith@example.com',
      surveyDate: '2026-11-28',
      likedMost: { students: true, campus: true },
      interestSource: 'FRIENDS',
      recommendation: 'VERY_LIKELY'
    });

    fixture.componentInstance.submit();
    const req = http.expectOne('http://localhost:8080/api/surveys');
    expect(req.request.method).toBe('POST');
    expect(req.request.body.state).toBe('VA');
    expect(req.request.body.likedMost).toEqual(['students', 'campus']);

    req.flush({ ...req.request.body, id: 1 });
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Thank you, John!');
  });

  it('should go back home on cancel', async () => {
    const fixture = TestBed.createComponent(SurveyForm);
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    await fixture.whenStable();

    const cancel = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('button'))
      .find(button => button.textContent?.trim() === 'Cancel')!;
    cancel.click();

    expect(navigate).toHaveBeenCalledWith(['/']);
  });
});

describe('SurveyForm in edit mode', () => {
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurveyForm],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: convertToParamMap({ id: '4' }) } } }
      ]
    }).compileComponents();
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should load the saved survey and save changes with PUT', async () => {
    const fixture = TestBed.createComponent(SurveyForm);
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    http.expectOne('http://localhost:8080/api/surveys/4').flush({
      id: 4, firstName: 'John', lastName: 'Smith', streetAddress: '4400 University Dr', city: 'Fairfax',
      state: 'VA', zip: '22030', telephone: '703-555-1234', email: 'jsmith@example.com',
      surveyDate: '2026-11-28', likedMost: ['students'], interestSource: 'FRIENDS',
      recommendation: 'LIKELY', comments: ''
    });
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toContain('Edit Survey #4');
    expect(page.querySelector<HTMLInputElement>('#firstName')?.value).toBe('John');
    expect(page.querySelector<HTMLInputElement>('#liked-0')?.checked).toBe(true);

    fixture.componentInstance.form.controls.city.setValue('Arlington');
    fixture.componentInstance.submit();
    const req = http.expectOne('http://localhost:8080/api/surveys/4');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body.city).toBe('Arlington');
    expect(req.request.body.likedMost).toEqual(['students']);
    req.flush({ ...req.request.body, id: 4 });

    expect(navigate).toHaveBeenCalledWith(['/surveys']);
    expect(TestBed.inject(NoticeService).take()).toBe('Survey #4 was updated.');
  });

  it('should show an error when the survey does not exist', async () => {
    const fixture = TestBed.createComponent(SurveyForm);
    http.expectOne('http://localhost:8080/api/surveys/4')
      .flush({ message: 'Survey 4 not found' }, { status: 404, statusText: 'Not Found' });
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelector('.alert-danger')?.textContent)
      .toContain('Survey 4 not found');
  });
});
