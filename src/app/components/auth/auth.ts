import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-auth',
  standalone: false,
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth {
  username = '';
  password = '';
  showPassword = false;
  remember = true;

  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  constructor() {
    if (this.auth.isAuthenticated()) {
      void this.router.navigate(['/profile']);
    }
    this.username = this.auth.rememberedUser();
  }

  onSubmit(): void {
    if (this.auth.login(this.username.trim(), this.password, this.remember)) {
      this.toast.show('Welcome back!');
      const returnUrl = this.router
        .parseUrl(this.router.url)
        .queryParamMap.get('return');
      void this.router.navigateByUrl(returnUrl ?? '/profile');
    } else {
      this.toast.show('Invalid username or password.', 'error');
    }
  }

  goHome(): void {
    void this.router.navigate(['/']);
  }
}
