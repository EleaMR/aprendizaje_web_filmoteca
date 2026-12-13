import { inject, Injectable, signal } from '@angular/core';
import { Observable, switchMap, tap } from 'rxjs';

import { DataService } from '../../../core/services/data.service';
import { Account, RequestTokenResponse, SessionResponse } from '../models/auth.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly dataService = inject(DataService);
  private readonly accountState = signal<Account | null>(null);
  private sessionId: string | null = null;

  readonly account = this.accountState.asReadonly();

  login(username: string, password: string): Observable<Account> {
    return this.dataService.get<RequestTokenResponse>('authentication/token/new').pipe(
      switchMap(({ request_token }) =>
        this.dataService.post<RequestTokenResponse>('authentication/token/validate_with_login', {
          username,
          password,
          request_token,
        }),
      ),
      switchMap(({ request_token }) =>
        this.dataService.post<SessionResponse>('authentication/session/new', { request_token }),
      ),
      tap(({ session_id }) => (this.sessionId = session_id)),
      switchMap(({ session_id }) => this.dataService.get<Account>('account', { session_id })),
      tap((account) => this.accountState.set(account)),
    );
  }

  logout(): void {
    this.sessionId = null;
    this.accountState.set(null);
  }
}
