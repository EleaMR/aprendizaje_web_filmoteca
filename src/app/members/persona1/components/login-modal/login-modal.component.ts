import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap/modal';
import { TranslatePipe } from '@ngx-translate/core';
import { finalize } from 'rxjs';

import { AuthService } from '../../services/auth.service';

const INVALID_CREDENTIALS = 30;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, TranslatePipe],
  selector: 'app-persona1-login-modal',
  styleUrl: './login-modal.component.scss',
  templateUrl: './login-modal.component.html',
})
export class LoginModalComponent {
  private readonly authService = inject(AuthService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly activeModal = inject(NgbActiveModal);
  protected readonly errorKey = signal<string | null>(null);
  protected readonly loading = signal(false);

  protected readonly form = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: Validators.required }),
    password: new FormControl('', { nonNullable: true, validators: Validators.required }),
  });

  protected submit(): void {
    if (this.loading()) {
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { username, password } = this.form.getRawValue();

    this.errorKey.set(null);
    this.loading.set(true);

    this.authService
      .login(username, password)
      .pipe(
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => this.activeModal.close(),
        error: (error: HttpErrorResponse) => {
          this.form.controls.password.reset();
          this.errorKey.set(
            error.error?.status_code === INVALID_CREDENTIALS
              ? 'PERSONA1.LOGIN.INVALID_CREDENTIALS'
              : 'PERSONA1.LOGIN.ERROR',
          );
        },
      });
  }
}
