import { Injectable } from '@angular/core';

// holds a one-time message for the next page, e.g. "Survey #4 was updated."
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
