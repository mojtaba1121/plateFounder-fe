import { ErrorHandler, Injectable, Injector } from '@angular/core';
import { ToastService } from '../services/toast.service';

@Injectable()
export class GlobalErrorHandler extends ErrorHandler {
  constructor(private readonly injector: Injector) {
    super();
  }

  override handleError(error: unknown): void {
    const toastService = this.injector.get(ToastService);
    toastService.error('خطای غیرمنتظره رخ داد.');
    super.handleError(error);
  }
}
