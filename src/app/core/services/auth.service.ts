import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { CaptchaCheckResponseDto } from '../dto/captcha-check-response.dto';
import { LoginRequestDto } from '../dto/login-request.dto';
import { LoginResponseDto } from '../dto/login-response.dto';
import { OkResponseDto } from '../dto/ok-response.dto';
import { AuthSession } from '../models/auth-session.interface';
import { environment } from '../../../environment/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly accessTokenKey = 'auth_access_token';
  private readonly refreshTokenKey = 'auth_refresh_token';
  private readonly tokenTypeKey = 'auth_token_type';
  private readonly expiresAtKey = 'auth_token_expires_at';

  constructor(private readonly http: HttpClient) {}

  login(payload: LoginRequestDto): Observable<LoginResponseDto> {
    return this.http
      .post<LoginResponseDto>(`${environment.API_BASE_URL}/v1/auth/login`, payload)
      .pipe(tap((response) => this.persistSession(response)));
  }

  checkCaptcha(): Observable<CaptchaCheckResponseDto> {
    return this.http.get<CaptchaCheckResponseDto>(`${environment.API_BASE_URL}/v1/auth/captcha/check`);
  }

  logout(): Observable<OkResponseDto> {
    const refreshToken = localStorage.getItem(this.refreshTokenKey);
    if (!refreshToken) {
      return this.http.post<OkResponseDto>(`${environment.API_BASE_URL}/v1/auth/logout`, {});
    }
    return this.http.post<OkResponseDto>(`${environment.API_BASE_URL}/v1/auth/logout`, {
      refresh_token: refreshToken
    });
  }

  isTokenValid(): boolean {
    const token = this.getAccessToken();
    const expiresAt = this.getExpiresAt();
    if (!token || !expiresAt) {
      return false;
    }
    return Date.now() < expiresAt;
  }

  getAccessToken(): string | null {
    return localStorage.getItem(this.accessTokenKey);
  }

  getSession(): AuthSession | null {
    const accessToken = this.getAccessToken();
    const refreshToken = localStorage.getItem(this.refreshTokenKey);
    const tokenType = localStorage.getItem(this.tokenTypeKey);
    const expiresAtRaw = localStorage.getItem(this.expiresAtKey);
    const expiresAt = expiresAtRaw ? Number(expiresAtRaw) : NaN;

    if (!accessToken || !refreshToken || !tokenType || Number.isNaN(expiresAt)) {
      return null;
    }

    return {
      accessToken,
      refreshToken,
      tokenType,
      expiresAt
    };
  }

  clearSession(): void {
    localStorage.removeItem(this.accessTokenKey);
    localStorage.removeItem(this.refreshTokenKey);
    localStorage.removeItem(this.tokenTypeKey);
    localStorage.removeItem(this.expiresAtKey);
  }

  private persistSession(response: LoginResponseDto): void {
    const expiresIn = Number(response.expires_in);
    const expiresAt = Number.isFinite(expiresIn) && expiresIn > 0
      ? Date.now() + expiresIn * 1000
      : Date.now() - 1;

    localStorage.setItem(this.accessTokenKey, response.access_token);
    localStorage.setItem(this.refreshTokenKey, response.refresh_token);
    localStorage.setItem(this.tokenTypeKey, response.token_type);
    localStorage.setItem(this.expiresAtKey, String(expiresAt));
  }

  private getExpiresAt(): number | null {
    const raw = localStorage.getItem(this.expiresAtKey);
    if (!raw) {
      return null;
    }
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : null;
  }
}
