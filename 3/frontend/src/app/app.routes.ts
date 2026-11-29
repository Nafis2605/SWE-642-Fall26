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
