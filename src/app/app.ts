import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AlertMessagePopup } from './shared/components/alert-message-popup/alert-message-popup';

@Component({
  selector: 'smm-root',
  imports: [RouterOutlet,AlertMessagePopup],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
