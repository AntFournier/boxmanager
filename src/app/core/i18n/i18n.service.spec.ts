import { TestBed } from '@angular/core/testing';
import { I18nService } from './i18n.service';
import { fr } from './fr';
import { ptBR } from './pt-BR';

describe('I18nService', () => {
  let service: I18nService;

  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(I18nService);
  });

  it('utilise le portugais du Brésil par défaut', () => {
    expect(service.lang()).toBe('pt-BR');
    expect(service.t('nav.invoices')).toBe('Faturas');
  });

  it('change de langue et la mémorise', () => {
    service.setLang('fr');
    expect(service.t('nav.invoices')).toBe('Factures');
    expect(localStorage.getItem('bm.lang')).toBe('fr');
  });

  it('formate les montants en réais depuis des centimes', () => {
    expect(service.formatCents(123456)).toMatch(/R\$\s1\.234,56/);
    service.setLang('fr');
    expect(service.formatCents(123456)).toMatch(/1\s234,56\sR\$/);
  });

  it('a les mêmes clés dans toutes les langues', () => {
    expect(Object.keys(fr).sort()).toEqual(Object.keys(ptBR).sort());
  });
});
