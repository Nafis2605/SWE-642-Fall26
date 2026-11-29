/*
 * Author: Fahim Arsad Nafis
 * Link: https://www.linkedin.com/in/fahim-arsad/
 * SWE 642 - Assignment 3
 *
 * The pages of the app and their addresses: home, the survey form, the survey list and the
 * edit page. Any other address goes back home.
 */

import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home, title: 'Student Survey - GMU' },
  {
    path: 'survey',
    loadComponent: () => import('./pages/survey-form/survey-form').then(m => m.SurveyForm),
    title: 'Take the Survey - GMU'
  },
  {
    path: 'surveys',
    loadComponent: () => import('./pages/survey-list/survey-list').then(m => m.SurveyList),
    title: 'All Surveys - GMU'
  },
  {
    path: 'surveys/:id/edit',
    loadComponent: () => import('./pages/survey-form/survey-form').then(m => m.SurveyForm),
    title: 'Edit Survey - GMU'
  },
  { path: '**', redirectTo: '' }
];
