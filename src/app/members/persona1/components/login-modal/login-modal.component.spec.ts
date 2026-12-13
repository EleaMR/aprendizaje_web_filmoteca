import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap/modal';
import { provideTranslateService } from '@ngx-translate/core';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';

import { AuthService } from '../../services/auth.service';
import { LoginModalComponent } from './login-modal.component';

describe('LoginModalComponent', () => {
  let fixture: ComponentFixture<LoginModalComponent>;
  let login: ReturnType<typeof vi.fn>;
  let close: ReturnType<typeof vi.fn>;

  const fill = (username: string, password: string) => {
    const element = fixture.nativeElement as HTMLElement;
    const usernameInput = element.querySelector<HTMLInputElement>('#login-username')!;
    const passwordInput = element.querySelector<HTMLInputElement>('#login-password')!;

    usernameInput.value = username;
    usernameInput.dispatchEvent(new Event('input'));
    passwordInput.value = password;
    passwordInput.dispatchEvent(new Event('input'));
  };

  const submit = async () => {
    (fixture.nativeElement as HTMLElement).querySelector('form')!.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
  };

  beforeEach(async () => {
    login = vi.fn();
    close = vi.fn();

    await TestBed.configureTestingModule({
      imports: [LoginModalComponent],
      providers: [
        provideTranslateService(),
        { provide: AuthService, useValue: { login } },
        { provide: NgbActiveModal, useValue: { close, dismiss: vi.fn() } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginModalComponent);
    await fixture.whenStable();
  });

  it('should not call the API when the form is empty', async () => {
    await submit();

    expect(login).not.toHaveBeenCalled();
  });

  it('should close the modal when the login succeeds', async () => {
    login.mockReturnValue(of({ id: 1, name: '', username: 'demo' }));

    fill('demo', 'secret');
    await submit();

    expect(login).toHaveBeenCalledWith('demo', 'secret');
    expect(close).toHaveBeenCalled();
  });

  it('should show an error and clear the password when the credentials are wrong', async () => {
    login.mockReturnValue(
      throwError(() => new HttpErrorResponse({ status: 401, error: { status_code: 30 } })),
    );

    fill('demo', 'wrong');
    await submit();

    const element = fixture.nativeElement as HTMLElement;
    expect(close).not.toHaveBeenCalled();
    expect(element.querySelector('.alert-danger')?.textContent).toContain(
      'PERSONA1.LOGIN.INVALID_CREDENTIALS',
    );
    expect(element.querySelector<HTMLInputElement>('#login-password')!.value).toBe('');
  });
});
