import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap/collapse';
import {
  NgbDropdown,
  NgbDropdownButtonItem,
  NgbDropdownItem,
  NgbDropdownMenu,
  NgbDropdownToggle,
} from '@ng-bootstrap/ng-bootstrap/dropdown';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap/modal';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

import { AuthService } from '../../services/auth.service';
import { LoginModalComponent } from '../login-modal/login-modal.component';

type Language = 'es' | 'en';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NgbCollapse,
    NgbDropdown,
    NgbDropdownButtonItem,
    NgbDropdownItem,
    NgbDropdownMenu,
    NgbDropdownToggle,
    RouterLink,
    RouterLinkActive,
    TranslatePipe,
  ],
  selector: 'app-persona1-navbar',
  styleUrl: './navbar.component.scss',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  private readonly authService = inject(AuthService);
  private readonly modalService = inject(NgbModal);
  private readonly translate = inject(TranslateService);

  protected readonly account = this.authService.account;
  protected readonly currentLang = this.translate.currentLang;
  protected readonly isMenuCollapsed = signal(true);
  protected readonly languages: readonly { code: Language; label: string }[] = [
    { code: 'es', label: 'Español' },
    { code: 'en', label: 'English' },
  ];

  protected changeLanguage(lang: Language): void {
    this.translate.use(lang);
  }

  protected openLogin(): void {
    this.isMenuCollapsed.set(true);
    this.modalService.open(LoginModalComponent, {
      ariaLabelledBy: 'login-title',
      centered: true,
    });
  }

  protected logout(): void {
    this.authService.logout();
  }

  protected toggleMenu(): void {
    this.isMenuCollapsed.update((collapsed) => !collapsed);
  }
}
