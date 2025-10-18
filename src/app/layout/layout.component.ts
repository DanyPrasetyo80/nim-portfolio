import { Component, computed, effect, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { AsyncPipe, NgIf, NgOptimizedImage } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-layout',
  imports: [RouterModule, NgOptimizedImage, MatToolbarModule, MatButtonModule, MatIconModule, MatSidenavModule, MatListModule, AsyncPipe, NgIf],
  styles: [`
    .brand { font-weight: 700; letter-spacing: .2px; }
    .spacer { flex: 1 1 auto; }
    .container { max-width: 1100px; margin: 0 auto; padding: 16px; }
    mat-sidenav { width: 260px; }
  `],
  template: `
<mat-sidenav-container class="mat-app-background" [hasBackdrop]="isHandset()">
  <mat-sidenav #drawer [mode]="isHandset() ? 'over':'side'" [opened]="!isHandset()">
    <mat-nav-list>
      <a mat-list-item routerLink="/" (click)="isHandset() && drawer.close()">Home</a>
      <a mat-list-item routerLink="/projects" (click)="isHandset() && drawer.close()">Projects</a>
      <a mat-list-item routerLink="/about" (click)="isHandset() && drawer.close()">About</a>
      <a mat-list-item routerLink="/contact" (click)="isHandset() && drawer.close()">Contact</a>
      <a mat-list-item routerLink="/experience" (click)="isHandset() && drawer.close()">Experience</a>
      <a mat-list-item routerLink="/blog" (click)="isHandset() && drawer.close()">Blog</a>
      <a mat-list-item routerLink="/publications" (click)="isHandset() && drawer.close()">Publications</a>
      <a mat-list-item routerLink="/resume" (click)="isHandset() && drawer.close()">Resume</a>
    </mat-nav-list>
  </mat-sidenav>

  <mat-sidenav-content>
    <mat-toolbar color="primary">
      <button mat-icon-button (click)="drawer.toggle()" *ngIf="isHandset()">
        <mat-icon>menu</mat-icon>
      </button>
      <span class="brand">dany Prasetyo</span>
      <span class="spacer"></span>
      <button mat-icon-button (click)="toggleTheme()" aria-label="Toggle dark mode">
        <mat-icon>{{ theme() === 'dark' ? 'light_mode' : 'dark_mode' }}</mat-icon>
      </button>
      <a mat-icon-button href="https://github.com/yourname" target="_blank" aria-label="GitHub"><mat-icon>code</mat-icon></a>
      <a mat-icon-button href="https://www.linkedin.com/in/yourname" target="_blank" aria-label="LinkedIn"><mat-icon>work</mat-icon></a>
    </mat-toolbar>

    <div class="container">
      <router-outlet />
    </div>

    <footer class="container" style="opacity:.8; padding-bottom:32px">
      © {{ year }}  fotofolio by dany Prasetyo
    </footer>
  </mat-sidenav-content>
</mat-sidenav-container>
  `
})
export class LayoutComponent {
  private bp = inject(BreakpointObserver);
  private handset = signal(false);
  theme = signal<'light' | 'dark'>((localStorage.getItem('theme') as 'light'|'dark') ?? 'light');

  year = new Date().getFullYear(); // ← tambahkan ini

  constructor() {
    this.bp.observe([Breakpoints.Handset]).subscribe(s => this.handset.set(s.matches));
    effect(() => {
      const t = this.theme();
      document.body.classList.toggle('dark-theme', t === 'dark');
      localStorage.setItem('theme', t);
    });
  }

  isHandset = () => this.handset();

  toggleTheme() {
    this.theme.update(v => v === 'dark' ? 'light' : 'dark');
  }
}
