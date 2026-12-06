import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

export interface Breadcrumb {
  readonly label: string;
  readonly route?: string;
}

/** Compact page heading: breadcrumb, title, description and projected actions. */
@Component({
  selector: 'smm-page-header',
  imports: [RouterLink, MatIconModule],
  templateUrl: './page-header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'smm-page-header' },
})
export class PageHeader {
  readonly title = input.required<string>();
  readonly description = input<string>();
  readonly breadcrumbs = input<readonly Breadcrumb[]>([]);
}
