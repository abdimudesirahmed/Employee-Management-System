import { Injectable } from '@angular/core';

export type ToastType = 'success' | 'error' | 'info';

export interface Toast {
  id: number;
  type: ToastType;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private toasts: Toast[] = [];
  private nextId = 1;
  private listeners: ((t: Toast[]) => void)[] = [];

  get list(): Toast[] {
    return [...this.toasts];
  }

  subscribe(fn: (t: Toast[]) => void): () => void {
    this.listeners.push(fn);
    fn(this.list);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== fn);
    };
  }

  private emit() {
    const list = this.list;
    this.listeners.forEach((fn) => fn(list));
  }

  success(message: string) {
    this.show('success', message);
  }

  error(message: string) {
    this.show('error', message);
  }

  info(message: string) {
    this.show('info', message);
  }

  show(type: ToastType, message: string) {
    this.toasts.push({ id: this.nextId++, type, message });
    this.emit();
    setTimeout(() => this.dismiss(this.toasts[this.toasts.length - 1].id), 4000);
  }

  dismiss(id: number) {
    this.toasts = this.toasts.filter((t) => t.id !== id);
    this.emit();
  }
}
