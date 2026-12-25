import { Injectable, signal } from '@angular/core';

export type NotificationType = 'success' | 'error' | 'info';

export interface NotificationItem {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private readonly itemsState = signal<NotificationItem[]>([]);
  private nextId = 1;

  readonly notifications = this.itemsState.asReadonly();

  success(title: string, message: string): void {
    this.show('success', title, message);
  }

  error(title: string, message: string): void {
    this.show('error', title, message, 5000);
  }

  info(title: string, message: string): void {
    this.show('info', title, message);
  }

  dismiss(id: number): void {
    this.itemsState.update((items) => items.filter((item) => item.id !== id));
  }

  private show(type: NotificationType, title: string, message: string, durationMs = 3800): void {
    const id = this.nextId;
    this.nextId += 1;
    const item: NotificationItem = { id, type, title, message };
    this.itemsState.update((items) => [...items, item]);
    setTimeout(() => this.dismiss(id), durationMs);
  }
}
