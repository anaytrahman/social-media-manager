import { ChangeDetectionStrategy, Component } from '@angular/core';
import { COPYRIGHT_TEXT, FOOTER_LINKS } from '../../../shared/constants/app.constants';

@Component({
  selector: 'smm-footer',
  template: `
    <span>{{ copyright }}</span>
    <nav class="smm-footer__links" aria-label="Footer">
      @for (link of links; track link.label) {
        <span class="smm-footer__link" aria-disabled="true">{{ link.label }}</span>
      }
    </nav>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'smm-footer', role: 'contentinfo' },
})
export class Footer {
  readonly copyright = COPYRIGHT_TEXT;
  readonly links = FOOTER_LINKS;
}
