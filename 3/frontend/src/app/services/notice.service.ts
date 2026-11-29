/*
 * Author: Fahim Arsad Nafis
 * Link: https://www.linkedin.com/in/fahim-arsad/
 * SWE 642 - Assignment 3
 *
 * Holds a one-time message for the next page, like "Survey #4 was updated." after saving an
 * edit.
 */

import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NoticeService {
  private message: string | null = null;

  set(message: string) {
    this.message = message;
  }

  take(): string | null {
    const message = this.message;
    this.message = null;
    return message;
  }
}
