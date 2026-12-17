import { Service } from '@angular/core';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

/**
 * Seul point d'accès à Supabase. Les composants n'utilisent jamais ce service directement :
 * ils passent par le service de leur domaine (centres, box, clients…).
 */
@Service()
export class SupabaseService {
  private client: SupabaseClient | null = null;

  /** Vrai quand l'URL et la clé anon sont renseignées dans l'environnement. */
  readonly isConfigured = environment.supabaseUrl !== '' && environment.supabaseAnonKey !== '';

  /** Client Supabase, créé au premier appel. Lève une erreur si la configuration manque. */
  get db(): SupabaseClient {
    if (!this.isConfigured) {
      throw new Error('Supabase non configuré : renseigner src/environments/environment.ts');
    }
    this.client ??= createClient(environment.supabaseUrl, environment.supabaseAnonKey);
    return this.client;
  }
}
