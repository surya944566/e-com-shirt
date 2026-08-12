import { Component } from '@angular/core';

@Component({
  selector: 'app-newsletter',
  standalone: false,
  templateUrl: './newsletter.html',
  styleUrl: './newsletter.css',
})
export class Newsletter {
  email = '';
  subscribed = false;
  error = false;

  subscribe(): void {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim());
    if (!valid) {
      this.error = true;
      return;
    }
    this.error = false;
    this.subscribed = true;
  }
}
