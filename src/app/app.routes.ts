import { Routes } from '@angular/router';

/** Écrans de l'application, chargés à la demande. Les chemins sont en français, comme le métier. */
const placeholder = () => import('./shared/page-placeholder').then((m) => m.PagePlaceholder);

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'tableau-de-bord' },
  { path: 'tableau-de-bord', loadComponent: placeholder, data: { titleKey: 'nav.dashboard' } },
  { path: 'box', loadComponent: placeholder, data: { titleKey: 'nav.boxes' } },
  { path: 'clients', loadComponent: placeholder, data: { titleKey: 'nav.customers' } },
  { path: 'contrats', loadComponent: placeholder, data: { titleKey: 'nav.contracts' } },
  { path: 'factures', loadComponent: placeholder, data: { titleKey: 'nav.invoices' } },
  { path: '**', redirectTo: 'tableau-de-bord' },
];
