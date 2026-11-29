import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { INTEREST_SOURCES, RECOMMENDATIONS, Survey, labelFor } from '../../models/survey';
import { SurveyService } from '../../services/survey.service';
import { describeError } from '../../services/http-error';

@Component({
  selector: 'app-survey-list',
  imports: [DatePipe, RouterLink],
  templateUrl: './survey-list.html'
})
export class SurveyList {
  private readonly surveyService = inject(SurveyService);

  readonly surveys = signal<Survey[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');

  constructor() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.error.set('');
    this.surveyService.getAll().subscribe({
      next: surveys => {
        this.surveys.set(surveys);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set(describeError(err));
        this.loading.set(false);
      }
    });
  }

  interestLabel(survey: Survey): string {
    return labelFor(INTEREST_SOURCES, survey.interestSource);
  }

  recommendationLabel(survey: Survey): string {
    return labelFor(RECOMMENDATIONS, survey.recommendation);
  }
}
