import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  selector: 'app-otp-page',
  standalone: true,
  imports: [CommonModule, TranslateModule, CardComponent],
  templateUrl: './otp-page.component.html',
  styleUrl: './otp-page.component.css'
})
export class OtpPageComponent {}
