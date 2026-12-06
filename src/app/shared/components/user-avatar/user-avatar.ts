import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type AvatarSize = 'sm' | 'default' | 'md';

const AVATAR_TONE_COUNT = 6; // matches $avatar-tones in _variable.scss

/** Circular avatar: image when available, otherwise coloured initials. */
@Component({
  selector: 'smm-user-avatar',
  template: `
    @if (imageUrl(); as src) {
      <img class="smm-avatar__img" [src]="src" [alt]="name()" />
    } @else {
      <span aria-hidden="true">{{ initials() }}</span>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClass()',
    '[attr.title]': 'name()',
  },
})
export class UserAvatar {
  readonly name = input.required<string>();
  readonly imageUrl = input<string | undefined>();
  readonly size = input<AvatarSize>('default');
  readonly ring = input(false);

  readonly initials = computed(() =>
    this.name()
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase(),
  );

  private readonly tone = computed(() => {
    const hash = [...this.name()].reduce((sum, char) => sum + char.charCodeAt(0), 0);
    return (hash % AVATAR_TONE_COUNT) + 1;
  });

  readonly hostClass = computed(() =>
    [
      'smm-avatar',
      `smm-avatar--tone-${this.tone()}`,
      this.size() !== 'default' ? `smm-avatar--${this.size()}` : '',
      this.ring() ? 'smm-avatar--ring' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}
