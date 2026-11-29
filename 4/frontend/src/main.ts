/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Starts the Angular app with the settings from app.config.ts.
 */

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
