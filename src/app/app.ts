import { DOCUMENT } from '@angular/common';
import { afterNextRender, Component, inject, Injector, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, skip } from 'rxjs';
import { CenterService } from './core/center.service';
import { I18nService } from './core/i18n/i18n.service';
import { SupabaseService } from './core/supabase.service';
import { AppHeader } from './layout/app-header';
import { Sidebar } from './layout/sidebar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar, AppHeader],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  protected readonly i18n = inject(I18nService);
  protected readonly supabase = inject(SupabaseService);
  private readonly centers = inject(CenterService);
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);

  constructor() {
    // Après chaque changement d'écran, le focus va sur le titre du nouvel écran (lecteurs d'écran, clavier).
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        skip(1),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        afterNextRender(() => this.document.querySelector<HTMLElement>('main h1')?.focus(), {
          injector: this.injector,
        });
      });
  }

  ngOnInit(): void {
    void this.centers.load();
  }
}
