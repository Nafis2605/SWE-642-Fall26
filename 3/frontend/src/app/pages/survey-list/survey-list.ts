/*
 * Author: Fahim Arsad Nafis
 * Link: https://www.linkedin.com/in/fahim-arsad/
 * SWE 642 - Assignment 3
 *
 * Shows every saved survey in a table and deletes a survey once the user confirms.
 */

import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { INTEREST_SOURCES, RECOMMENDATIONS, Survey, labelFor } from '../../models/survey';
import { SurveyService } from '../../services/survey.service';
import { describeError } from '../../services/http-error';
import { NoticeService } from '../../services/notice.service';

interface Notice {
  type: 'success' | 'danger';
  text: string;
}

@Component({
  selector: 'app-survey-list',
  imports: [DatePipe, RouterLink],
  templateUrl: './survey-list.html'
})
export class SurveyList {
  private readonly surveyService = inject(SurveyService);
  private readonly notices = inject(NoticeService);

  readonly surveys = signal<Survey[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');
  readonly notice = signal<Notice | null>(null);
  readonly deletingId = signal<number | null>(null);

  constructor() {
    // the edit page leaves a message when it sends the user back here
    const updated = this.notices.take();
    if (updated) {
      this.notice.set({ type: 'success', text: updated });
    }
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

  remove(survey: Survey) {
    const name = `${survey.firstName} ${survey.lastName}`;
    if (!confirm(`Delete the survey from ${name}? This cannot be undone.`)) {
      return;
    }

    const id = survey.id!;
    this.deletingId.set(id);
    this.surveyService.delete(id).subscribe({
      next: () => {
        this.surveys.update(list => list.filter(s => s.id !== id));
        this.notice.set({ type: 'success', text: `Survey #${id} from ${name} was deleted.` });
        this.deletingId.set(null);
      },
      error: (err: HttpErrorResponse) => {
        this.notice.set({ type: 'danger', text: describeError(err) });
        this.deletingId.set(null);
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
