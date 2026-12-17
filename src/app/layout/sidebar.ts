import { NgOptimizedImage } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { I18nService } from '../core/i18n/i18n.service';
import type { MessageKey } from '../core/i18n/pt-BR';
import { Icon, type IconName } from '../shared/icon';

interface NavItem {
  path: string;
  label: MessageKey;
  icon: IconName;
}

/** Menu latéral noir. Replié sur le symbole seul quand l'écran est étroit. */
@Component({
  selector: 'app-sidebar',
  imports: [NgOptimizedImage, RouterLink, RouterLinkActive, Icon],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  protected readonly i18n = inject(I18nService);

  protected readonly items: readonly NavItem[] = [
    { path: '/tableau-de-bord', label: 'nav.dashboard', icon: 'dashboard' },
    { path: '/box', label: 'nav.boxes', icon: 'warehouse' },
    { path: '/clients', label: 'nav.customers', icon: 'users' },
    { path: '/contrats', label: 'nav.contracts', icon: 'file-text' },
    { path: '/factures', label: 'nav.invoices', icon: 'receipt' },
  ];
}
