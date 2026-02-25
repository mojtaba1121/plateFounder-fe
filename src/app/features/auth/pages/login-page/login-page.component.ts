import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { CaptchaChallengeDto } from '../../../../core/dto/captcha-challenge.dto';
import { ErrorResponseDto } from '../../../../core/dto/error-response.dto';
import { AuthService } from '../../../../core/services/auth.service';
import { ErrorMessageService } from '../../../../core/services/error-message.service';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { FormComponent } from '../../../../shared/ui/form/form.component';
import { InputComponent } from '../../../../shared/ui/input/input.component';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule, CardComponent, FormComponent, InputComponent],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent implements OnInit {
  isSubmitting = false;
  isCheckingCaptcha = false;
  errorMessage = '';
  captchaImage = '';
  captchaRequired = false;

  form = {
    username: '',
    password: '',
    captchaCode: ''
  };

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router,
    private readonly errorMessageService: ErrorMessageService
  ) {}

  ngOnInit(): void {
    this.fetchCaptchaStatus();
  }

  onSubmit(): void {
    if (this.isSubmitting) {
      return;
    }

    this.errorMessage = '';

    if (!this.form.username || !this.form.password) {
      this.errorMessage = 'نام کاربری و رمز عبور الزامی است.';
      return;
    }

    this.isSubmitting = true;

    const payload = {
      username: this.form.username,
      password: this.form.password,
      ...(this.form.captchaCode ? { captcha_code: this.form.captchaCode } : {})
    };

    this.authService.login(payload).subscribe({
      next: () => {
        this.isSubmitting = false;
        void this.router.navigate(['/app/dashboard']);
      },
      error: (error: unknown) => {
        this.isSubmitting = false;
        this.handleError(error);
      }
    });
  }

  refreshCaptcha(): void {
    this.fetchCaptchaStatus(true);
  }

  private handleError(error: unknown): void {
    if (error instanceof HttpErrorResponse) {
      this.errorMessage = this.errorMessageService.getMessage(error);

      const body = error.error as ErrorResponseDto | undefined;
      const details = body?.error?.details as CaptchaChallengeDto | undefined;
      if (details?.captcha_image) {
        this.captchaImage = details.captcha_image;
        this.captchaRequired = true;
      }

      const errorCode = body?.error?.code;
      if (
        error.status === 401 ||
        errorCode === 'INVALID_CREDENTIALS' ||
        errorCode === 'CAPTCHA_INVALID'
      ) {
        this.form.captchaCode = '';
        this.refreshCaptcha();
      }
      return;
    }

    this.errorMessage = 'ورود ناموفق بود.';
  }

  private fetchCaptchaStatus(force = false): void {
    if (this.isCheckingCaptcha) {
      return;
    }

    if (!force && this.captchaRequired) {
      return;
    }

    this.isCheckingCaptcha = true;
    this.authService.checkCaptcha().subscribe({
      next: (response) => {
        this.captchaRequired = response.required;
        this.captchaImage = response.captcha_image ?? '';
        if (!this.captchaRequired) {
          this.form.captchaCode = '';
        }
        this.isCheckingCaptcha = false;
      },
      error: () => {
        this.isCheckingCaptcha = false;
      }
    });
  }
}
