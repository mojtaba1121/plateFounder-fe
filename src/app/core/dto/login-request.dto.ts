export interface LoginRequestDto {
  username: string;
  password: string;
  captcha_code?: string;
}
