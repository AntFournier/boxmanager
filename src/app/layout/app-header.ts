import { Component, inject } from '@angular/core';
import { CenterService } from '../core/center.service';
import { I18nService, LANGS, type Lang } from '../core/i18n/i18n.service';

/** En-tête : centre de travail et langue de l'interface. */
@Component({
  selector: 'app-header',
  host: { role: 'banner' },
  template: `
    <div class="field center">
      @if (centers.centers().length > 0) {
        <label for="center-select">{{ i18n.t('header.center') }}</label>
        <select
          id="center-select"
          class="pill"
          [value]="centers.selected()?.id"
          (change)="centers.select(asValue($event))"
        >
          @for (center of centers.centers(); track center.id) {
            <option [value]="center.id">{{ center.name }}</option>
          }
        </select>
      } @else {
        <span class="label">{{ i18n.t('header.center') }}</span>
        <span class="pill empty">{{ i18n.t('header.noCenter') }}</span>
      }
    </div>

    <div class="field">
      <label for="lang-select">{{ i18n.t('header.language') }}</label>
      <select id="lang-select" [value]="i18n.lang()" (change)="setLang($event)">
        @for (lang of langs; track lang.code) {
          <option [value]="lang.code" [attr.lang]="lang.code">{{ lang.label }}</option>
        }
      </select>
    </div>
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: var(--space-3) var(--space-4);
      padding: var(--space-3) var(--space-8);
      background: var(--surface);
      border-bottom: 1px solid var(--border);
    }
    .field {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      min-width: 0;
    }
    label,
    .label {
      font: var(--text-label);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--ink-muted);
    }
    select,
    .pill {
      min-height: 44px;
      padding: var(--space-2) var(--space-3);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-sm);
      background: var(--surface);
      min-width: 0;
      max-width: 100%;
    }
    .pill {
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      border-radius: var(--radius-pill);
      padding-inline: var(--space-4);
      font: var(--text-body-strong);
    }
    .empty {
      color: var(--ink-muted);
      border-style: dashed;
    }
    @media (max-width: 900px) {
      :host {
        padding-inline: var(--space-6);
      }
    }
    /* Téléphone : un champ par ligne, la liste prend la largeur restante. */
    @media (max-width: 600px) {
      :host {
        padding-inline: var(--space-4);
      }
      .field {
        flex: 1 1 100%;
      }
      .field label,
      .field .label {
        flex: 0 0 4.5rem;
      }
      select {
        flex: 1;
      }
    }
  `,
})
export class AppHeader {
  protected readonly i18n = inject(I18nService);
  protected readonly centers = inject(CenterService);
  protected readonly langs = LANGS;

  protected asValue(event: Event): string {
    return (event.target as HTMLSelectElement).value;
  }

  protected setLang(event: Event): void {
    this.i18n.setLang(this.asValue(event) as Lang);
  }
}
