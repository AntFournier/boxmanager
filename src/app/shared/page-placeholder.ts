import { Component, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { I18nService } from '../core/i18n/i18n.service';
import type { MessageKey } from '../core/i18n/pt-BR';

/** Écran pas encore développé. Reçoit son titre par les données de la route. */
@Component({
  selector: 'app-page-placeholder',
  template: `
    <h1 tabindex="-1">{{ i18n.t(titleKey()) }}</h1>
    <p>{{ i18n.t('page.comingSoon') }}</p>
  `,
  styles: `
    h1 {
      margin-bottom: var(--space-4);
    }
    h1:focus {
      outline: none;
    }
    p {
      color: var(--ink-muted);
    }
  `,
})
export class PagePlaceholder {
  protected readonly i18n = inject(I18nService);
  private readonly title = inject(Title);

  readonly titleKey = input.required<MessageKey>();

  constructor() {
    effect(() => {
      this.title.setTitle(`${this.i18n.t(this.titleKey())} · Box Manager Web`);
    });
  }
}
