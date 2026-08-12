import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  name = '';
  email = '';
  username = '';
  password = '';
  confirm = '';
  showPassword = false;
  showConfirm = false;

  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  constructor() {
    if (this.auth.isAuthenticated()) {
      void this.router.navigate(['/profile']);
    }
  }

  onSubmit(): void {
    const name = this.name.trim();
    const email = this.email.trim();
    const username = this.username.trim();

    if (!name || !email || !username || !this.password) {
      this.toast.show('Please fill in all required fields.', 'error');
      return;
    }
    if (!EMAIL_RE.test(email)) {
      this.toast.show('Please enter a valid email address.', 'error');
      return;
    }
    if (this.password.length < 6) {
      this.toast.show('Password must be at least 6 characters.', 'error');
      return;
    }
    if (this.password !== this.confirm) {
      this.toast.show('Passwords do not match.', 'error');
      return;
    }
    if (!this.auth.register(name, email, username, this.password)) {
      this.toast.show('That username is already taken.', 'error');
      return;
    }

    this.toast.show('Welcome to EVERMADE!');
    void this.router.navigate(['/profile']);
  }

  goHome(): void {
    void this.router.navigate(['/']);
  }
}
