import { Component, inject } from '@angular/core';
import { ToastService, type ToastType } from '../../services/toast.service';
import type { IconName } from '../ui-icon/ui-icon';

@Component({
  selector: 'app-toast',
  standalone: false,
  templateUrl: './toast.html',
  styleUrl: './toast.css',
})
export class Toast {
  private readonly service = inject(ToastService);
  readonly toasts = this.service.toasts;

  readonly icons: Record<ToastType, IconName> = {
    success: 'check',
    error: 'x',
    info: 'bag',
  };

  dismiss(id: number): void {
    this.service.dismiss(id);
  }
}
