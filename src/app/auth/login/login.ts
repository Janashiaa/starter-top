import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login {
  email = '';
  password = '';
  showPassword = false;

  constructor(private router: Router) { }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  forget(): void {
    this.router.navigate(['/forget']);
  }

  login(): void {
    (window as any).showToast('Login successful', 'success');
    this.router.navigate(['/home']);
  }
}
