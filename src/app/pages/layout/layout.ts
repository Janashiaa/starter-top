import { Component, ChangeDetectorRef, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';

import {
  LucideAngularModule,
  Menu,
  House,
  ClipboardCheck,
  ChartBar,
  CircleCheck,
  Users,
  SlidersHorizontal,
  FileClock,
  FingerprintPattern,
  BookText,
  MessageCircle,
  LogIn,
} from 'lucide-angular';

@Component({
  selector: 'app-pages-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    LucideAngularModule,
  ],
  templateUrl: './layout.html',
  styleUrls: ['./layout.scss'],
})
export class Layout {
  settingsOpen = false;
  mobileMenuOpen = false;

  readonly Menu = Menu;
  readonly House = House;
  readonly ClipboardCheck = ClipboardCheck;
  readonly BarChart3 = ChartBar;
  readonly CheckCircle = CircleCheck;
  readonly Users = Users;
  readonly SlidersHorizontal = SlidersHorizontal;
  readonly FileClock = FileClock;
  readonly Lock = FingerprintPattern;
  readonly BookText = BookText;
  readonly Phone = MessageCircle;
  readonly LogOut = LogIn;

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef,
    @Inject('APP_VERSION') public appVersion: string
  ) { }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu() {
    this.mobileMenuOpen = false;
  }

  toggleSettings(event: MouseEvent): void {
    event.stopPropagation();
    this.settingsOpen = !this.settingsOpen;
    this.cdr.detectChanges();
  }

  closeSettings(): void {
    this.settingsOpen = false;
    this.cdr.detectChanges();
  }

  logout(): void {
    this.settingsOpen = false;
    this.cdr.detectChanges();
    this.router.navigate(['/login']);
  }
}
