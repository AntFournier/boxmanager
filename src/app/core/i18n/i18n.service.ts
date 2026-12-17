import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Service, signal } from '@angular/core';
import { fr } from './fr';
import { ptBR, type MessageKey, type Messages } from './pt-BR';

export type Lang = 'pt-BR' | 'fr';

export const LANGS: readonly { code: Lang; label: string }[] = [
  { code: 'pt-BR', label: 'Português (Brasil)' },
  { code: 'fr', label: 'Français' },
];

const DICTIONARIES: Record<Lang, Messages> = { 'pt-BR': ptBR, fr };
const STORAGE_KEY = 'bm.lang';

function isLang(value: string | null): value is Lang {
  return value === 'pt-BR' || value === 'fr';
}

/** Langue de l'interface, traductions et formats (montants, dates) selon la langue. */
@Service()
export class I18nService {
  private readonly document = inject(DOCUMENT);

  private readonly stored = localStorage.getItem(STORAGE_KEY);
  readonly lang = signal<Lang>(isLang(this.stored) ? this.stored : 'pt-BR');

  private readonly messages = computed(() => DICTIONARIES[this.lang()]);

  private readonly money = computed(
    () => new Intl.NumberFormat(this.lang(), { style: 'currency', currency: 'BRL' }),
  );

  constructor() {
    effect(() => {
      this.document.documentElement.lang = this.lang();
    });
  }

  setLang(lang: Lang): void {
    this.lang.set(lang);
    localStorage.setItem(STORAGE_KEY, lang);
  }

  /** Texte traduit. Lu dans un template, il se met à jour quand la langue change. */
  t(key: MessageKey): string {
    return this.messages()[key];
  }

  /** Montant stocké en centimes, affiché dans la monnaie (BRL) et le format de la langue. */
  formatCents(cents: number): string {
    return this.money().format(cents / 100);
  }

  formatDate(date: Date): string {
    return new Intl.DateTimeFormat(this.lang(), { dateStyle: 'short' }).format(date);
  }
}
