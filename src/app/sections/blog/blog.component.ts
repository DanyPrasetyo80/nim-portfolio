import { Component, inject } from '@angular/core';
import { AsyncPipe, DatePipe, NgFor, NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { combineLatest, map, startWith } from 'rxjs';

type BlogPost = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  summary: string;
};

@Component({
  standalone: true,
  selector: 'app-blog',
  imports: [
    NgFor, NgIf, AsyncPipe, DatePipe,
    MatCardModule, MatChipsModule,
    MatFormFieldModule, MatInputModule,
    ReactiveFormsModule
  ],
  styles: [`
    h2 { font-size: clamp(24px,3vw,36px); margin: 24px 0; }
    .list { display: grid; gap: 16px; }
    mat-card { cursor: default; }
  `],
  template: `
  <h2>Blog</h2>

  <mat-form-field appearance="outline" style="width:280px; margin-bottom:12px">
    <mat-label>Search posts</mat-label>
    <input matInput [formControl]="q" placeholder="keywords…">
  </mat-form-field>

  <div class="list">
    <mat-card appearance="outlined" *ngFor="let p of (filtered$ | async)">
      <mat-card-header>
        <mat-card-title>{{ p.title }}</mat-card-title>
        <mat-card-subtitle>{{ p.date | date:'MMM d, y' }}</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>
        <p>{{ p.summary }}</p>
        <mat-chip-set>
          <mat-chip *ngFor="let t of p.tags">{{ t }}</mat-chip>
        </mat-chip-set>
      </mat-card-content>
    </mat-card>
  </div>

  <p *ngIf="(filtered$ | async)?.length === 0" style="opacity:.7">No posts found.</p>
  `
})
export class BlogComponent {
  private http = inject(HttpClient);

  q = new FormControl('', { nonNullable: true });

  posts$ = this.http.get<BlogPost[]>('assets/blog.json').pipe(
    map(list => list.sort((a,b) => +new Date(b.date) - +new Date(a.date)))
  );

  filtered$ = combineLatest([
    this.posts$,
    this.q.valueChanges.pipe(startWith(this.q.value))
  ]).pipe(
    map(([list, q]) => {
      const term = q.trim().toLowerCase();
      if (!term) return list;
      return list.filter(p =>
        p.title.toLowerCase().includes(term) ||
        p.summary.toLowerCase().includes(term) ||
        p.tags.join(' ').toLowerCase().includes(term)
      );
    })
  );
}
