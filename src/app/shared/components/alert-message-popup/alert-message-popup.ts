import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AlertService } from '../../../core/services/alert';

@Component({
  selector: 'smm-alert-message-popup',
  imports: [],
  templateUrl: './alert-message-popup.html',
  styleUrl: './alert-message-popup.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertMessagePopup {
   readonly alert = inject(AlertService);
}
