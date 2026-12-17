import { computed, inject, Service, signal } from '@angular/core';
import { SupabaseService } from './supabase.service';

export interface Center {
  id: string;
  name: string;
}

const STORAGE_KEY = 'bm.centerId';

/** Liste des centres et centre de travail sélectionné. Toutes les données sont filtrées sur ce centre. */
@Service()
export class CenterService {
  private readonly supabase = inject(SupabaseService);

  private readonly selectedId = signal<string | null>(localStorage.getItem(STORAGE_KEY));

  readonly centers = signal<Center[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly selected = computed(() => {
    const list = this.centers();
    return list.find((c) => c.id === this.selectedId()) ?? list[0] ?? null;
  });

  select(id: string): void {
    this.selectedId.set(id);
    localStorage.setItem(STORAGE_KEY, id);
  }

  async load(): Promise<void> {
    if (!this.supabase.isConfigured) {
      return;
    }
    this.loading.set(true);
    this.error.set(null);
    const { data, error } = await this.supabase.db.from('centers').select('id, name').order('name');
    this.loading.set(false);
    if (error) {
      this.error.set(error.message);
      return;
    }
    this.centers.set(data ?? []);
  }
}
