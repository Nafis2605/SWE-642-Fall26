import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { SurveyForm } from './pages/survey-form/survey-form';
import { SurveyList } from './pages/survey-list/survey-list';

export const routes: Routes = [
  { path: '', component: Home, title: 'Student Survey - GMU' },
  { path: 'survey', component: SurveyForm, title: 'Take the Survey - GMU' },
  { path: 'surveys', component: SurveyList, title: 'All Surveys - GMU' },
  { path: '**', redirectTo: '' }
];
