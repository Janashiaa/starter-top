import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forget',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './forget.html',
  styleUrls: ['./forget.scss'],
})
export class Forget {
  password: string = '';
  confirmpassword: string = '';
  showPassword: boolean = false;
  codeSent: boolean = false;
  codeConfirmed: boolean = false;
  needSendCode: boolean = true;

  sendCode(): void {
    this.codeSent = true;
    this.needSendCode = false;
  }

  confirmCode(): void {
    this.codeSent = false;
    this.codeConfirmed = true;
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  
  proceedReset(): void {
    if (this.password !== this.confirmpassword) {
      alert('Passwords do not match!');
      return;
    }
    alert('Password has been reset successfully!');
  }
}
