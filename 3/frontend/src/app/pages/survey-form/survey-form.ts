/*
 * Author: Fahim Arsad Nafis
 * Link: https://www.linkedin.com/in/fahim-arsad/
 * SWE 642 - Assignment 3
 *
 * The student survey form. The same page is used for new surveys and for editing a saved
 * one, and it shows a thank-you message after a new survey is submitted.
 */

import { Component, ElementRef, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { INTEREST_SOURCES, InterestSource, LIKED_OPTIONS, RECOMMENDATIONS, Recommendation, Survey } from '../../models/survey';
import { SurveyService } from '../../services/survey.service';
import { describeError } from '../../services/http-error';
import { NoticeService } from '../../services/notice.service';

const ERROR_MESSAGES: Record<string, Record<string, string>> = {
  firstName: { required: 'First name is required' },
  lastName: { required: 'Last name is required' },
  streetAddress: { required: 'Street address is required' },
  city: { required: 'City is required' },
  state: { required: 'State is required', pattern: 'State must be 2 letters, like VA' },
  zip: { required: 'Zip is required', pattern: 'Zip must be 5 digits, like 22030' },
  telephone: { required: 'Telephone is required', pattern: 'Telephone must look like 703-555-1234' },
  email: { required: 'Email is required', email: 'Email is not valid' },
  surveyDate: { required: 'Survey date is required' }
};

@Component({
  selector: 'app-survey-form',
  imports: [ReactiveFormsModule, RouterLink, DatePipe],
  templateUrl: './survey-form.html'
})
export class SurveyForm {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly surveyService = inject(SurveyService);
  private readonly router = inject(Router);
  private readonly notices = inject(NoticeService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  // set when the page is opened from the Edit button (/surveys/:id/edit)
  readonly editId = idFromRoute(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  readonly likedOptions = LIKED_OPTIONS;
  readonly interestSources = INTEREST_SOURCES;
  readonly recommendations = RECOMMENDATIONS;

  readonly form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    streetAddress: ['', Validators.required],
    city: ['', Validators.required],
    state: ['', [Validators.required, Validators.pattern(/^[A-Za-z]{2}$/)]],
    zip: ['', [Validators.required, Validators.pattern(/^\d{5}(-\d{4})?$/)]],
    telephone: ['', [Validators.required, Validators.pattern(/^\d{3}-\d{3}-\d{4}$/)]],
    email: ['', [Validators.required, Validators.email]],
    surveyDate: [today(), Validators.required],
    // one true/false per checkbox, turned into a list of names on submit
    likedMost: this.fb.group(Object.fromEntries(LIKED_OPTIONS.map(option => [option, false]))),
    interestSource: this.fb.control<InterestSource | null>(null),
    recommendation: this.fb.control<Recommendation | null>(null),
    comments: ['']
  });

  readonly loading = signal(false);
  readonly loadError = signal('');
  readonly saving = signal(false);
  readonly saved = signal<Survey | null>(null);
  readonly serverError = signal('');

  constructor() {
    if (this.editId !== null) {
      this.loadSurvey(this.editId);
    }
  }

  private loadSurvey(id: number) {
    this.loading.set(true);
    this.surveyService.get(id).subscribe({
      next: survey => {
        this.form.patchValue({ ...survey, likedMost: toCheckboxes(survey.likedMost) });
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.loadError.set(describeError(err));
        this.loading.set(false);
      }
    });
  }

  errorFor(field: keyof typeof ERROR_MESSAGES): string | null {
    const control = this.form.get(field);
    if (!control || !control.invalid || !control.touched) {
      return null;
    }
    const firstError = Object.keys(control.errors ?? {})[0];
    return ERROR_MESSAGES[field][firstError] ?? 'This field is not valid';
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      // jump to the first field that needs fixing
      const firstInvalid = this.host.nativeElement.querySelector<HTMLElement>('input.ng-invalid');
      firstInvalid?.scrollIntoView({ block: 'center' });
      firstInvalid?.focus({ preventScroll: true });
      return;
    }

    const value = this.form.getRawValue();
    const survey: Survey = {
      ...value,
      state: value.state.toUpperCase(),
      likedMost: LIKED_OPTIONS.filter(option => value.likedMost[option])
    };

    this.saving.set(true);
    this.serverError.set('');
    const id = this.editId;
    const request = id === null ? this.surveyService.create(survey) : this.surveyService.update(id, survey);
    request.subscribe({
      next: result => {
        this.saving.set(false);
        if (id === null) {
          this.saved.set(result);
        } else {
          this.notices.set(`Survey #${id} was updated.`);
          this.router.navigate(['/surveys']);
        }
      },
      error: (err: HttpErrorResponse) => {
        this.saving.set(false);
        this.serverError.set(describeError(err));
      }
    });
  }

  startOver() {
    this.form.reset();
    this.saved.set(null);
  }

  cancel() {
    this.router.navigate([this.editId === null ? '/' : '/surveys']);
  }
}

function today(): string {
  // yyyy-mm-dd in local time, the format a date input expects
  return new Date().toLocaleDateString('en-CA');
}

function idFromRoute(param: string | null): number | null {
  return param === null ? null : Number(param);
}

function toCheckboxes(likedMost: string[]): Record<string, boolean> {
  return Object.fromEntries(LIKED_OPTIONS.map(option => [option, likedMost.includes(option)]));
}
