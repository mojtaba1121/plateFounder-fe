import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ToastVariant = 'info' | 'success' | 'warning' | 'danger';

export interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
  duration: number;
  leaving: boolean;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly itemsSubject = new BehaviorSubject<ToastItem[]>([]);
  readonly items$ = this.itemsSubject.asObservable();
  private counter = 0;
  private readonly exitDuration = 220;

  info(message: string, duration = 4000): void {
    this.show(message, 'info', duration);
  }

  success(message: string, duration = 4000): void {
    this.show(message, 'success', duration);
  }

  warning(message: string, duration = 4000): void {
    this.show(message, 'warning', duration);
  }

  error(message: string, duration = 5000): void {
    this.show(message, 'danger', duration);
  }

  show(message: string, variant: ToastVariant, duration: number): void {
    const id = `toast-${Date.now()}-${this.counter++}`;
    const item: ToastItem = { id, message, variant, duration, leaving: false };
    this.itemsSubject.next([...this.itemsSubject.value, item]);

    window.setTimeout(() => {
      this.remove(id);
    }, duration);
  }

  remove(id: string): void {
    const items = this.itemsSubject.value;
    const target = items.find((item) => item.id === id);
    if (!target || target.leaving) {
      return;
    }

    const updated = items.map((item) => (item.id === id ? { ...item, leaving: true } : item));
    this.itemsSubject.next(updated);

    window.setTimeout(() => {
      this.itemsSubject.next(this.itemsSubject.value.filter((item) => item.id !== id));
    }, this.exitDuration);
  }
}
