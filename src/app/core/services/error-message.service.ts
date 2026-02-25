import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { ErrorResponseDto } from '../dto/error-response.dto';

@Injectable({ providedIn: 'root' })
export class ErrorMessageService {
  constructor(private readonly translate: TranslateService) {}

  getMessage(error: HttpErrorResponse): string {
    const body = error.error as ErrorResponseDto | undefined;
    const serverMessage = body?.error?.message;

    const fromMessageKey = this.translateKey(this.buildKeyFromMessage(serverMessage));
    if (fromMessageKey) {
      return fromMessageKey;
    }

    if (serverMessage && this.isPersian(serverMessage)) {
      return serverMessage;
    }

    if (error.status === 0) {
      return this.translate.instant('ERRORS.NETWORK');
    }

    if (error.status === 401) {
      return this.translate.instant('ERRORS.UNAUTHORIZED');
    }

    if (error.status === 403) {
      return this.translate.instant('ERRORS.FORBIDDEN');
    }

    if (error.status === 404) {
      return this.translate.instant('ERRORS.NOT_FOUND');
    }

    if (error.status >= 500) {
      return this.translate.instant('ERRORS.SERVER');
    }

    return this.translate.instant('ERRORS.REQUEST_FAILED');
  }

  private translateKey(key: string | null): string | null {
    if (!key) {
      return null;
    }
    const translated = this.translate.instant(key);
    return translated !== key ? translated : null;
  }

  private buildKeyFromMessage(message?: string): string | null {
    if (!message || this.isPersian(message)) {
      return null;
    }

    if (!message) {
      return null;
    }

    return `ERRORS.${message}`;
  }

  private isPersian(message: string): boolean {
    return /[\u0600-\u06FF]/.test(message);
  }
}
