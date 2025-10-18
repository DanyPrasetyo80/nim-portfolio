import { Component } from '@angular/core';
import { NgFor, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';

type ExperienceItem = {
  role: string;
  org: string;
  start: string; // ISO date
  end?: string;  // ISO date / undefined = present
  summary: string;
  skills: string[];
};

@Component({
  standalone: true,
  selector: 'app-experience',
  imports: [NgFor, DatePipe, MatCardModule, MatChipsModule],
  styles: [`
    h2 { font-size: clamp(24px,3vw,36px); margin: 24px 0; }
    .stack { display: grid; gap: 16px; }
    mat-card { border-left: 6px solid var(--mat-sys-primary); }
    .meta { opacity:.8; }
  `],
  template: `
  <h2>Experience</h2>
  <div class="stack">
    <mat-card appearance="outlined" *ngFor="let e of items">
      <mat-card-header>
        <mat-card-title>{{ e.role }} — {{ e.org }}</mat-card-title>
        <mat-card-subtitle class="meta">
          {{ e.start | date:'MMM y' }} – {{ e.end ? (e.end | date:'MMM y') : 'Present' }}
        </mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <p>{{ e.summary }}</p>
        <mat-chip-set>
          <mat-chip *ngFor="let s of e.skills">{{ s }}</mat-chip>
        </mat-chip-set>
      </mat-card-content>
    </mat-card>
  </div>
  `
})
export class ExperienceComponent {
  items: ExperienceItem[] = [
    {
      role: 'Full-Stack Engineer',
      org: 'DIAS (Adaptive Assessment)',
      start: '2023-05-01',
      summary: 'Bangun platform penilaian adaptif berbasis IRT-3PL, Kafka/Spark, dan dashboard analitik.',
      skills: ['Angular', 'Spring Boot', 'Kafka', 'HBase', 'CI/CD']
    },
    {
      role: 'Mobile Engineer',
      org: 'Digital Forensics Lab',
      start: '2022-02-01',
      end: '2023-03-01',
      summary: 'Android app utk akuisisi/analisis data forensik dengan pipeline aman dan audit trail.',
      skills: ['Android', 'Room', 'Jetpack', 'Security']
    }
  ];
}
