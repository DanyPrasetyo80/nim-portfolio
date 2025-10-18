import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { NgIf, NgFor, NgOptimizedImage } from '@angular/common';
import { Project } from '../../models/project';

@Component({
  standalone: true,
  selector: 'app-project-card',
  imports: [MatCardModule, MatChipsModule, NgIf, NgFor, NgOptimizedImage],
  styles: [`
    mat-card { height: 100%; display:flex; flex-direction:column; }
    .spacer { flex:1 1 auto; }
    .thumb { border-radius: 12px; width: 100%; height: 180px; object-fit: cover; }
  `],
  template: `
<mat-card appearance="outlined">
  <img *ngIf="project().cover" [ngSrc]="project().cover!" width="640" height="360" class="thumb" alt="{{project().title}} cover">
  <mat-card-header>
    <mat-card-title>{{ project().title }}</mat-card-title>
    <mat-card-subtitle>{{ project().summary }}</mat-card-subtitle>
  </mat-card-header>
  <mat-card-content>
    <mat-chip-set>
      <mat-chip *ngFor="let t of project().tags">{{ t }}</mat-chip>
    </mat-chip-set>
  </mat-card-content>
  <div class="spacer"></div>
  <mat-card-actions align="end">
    <a *ngIf="project().link" mat-button [href]="project().link" target="_blank">Live</a>
    <a *ngIf="project().repo" mat-button [href]="project().repo" target="_blank">Code</a>
  </mat-card-actions>
</mat-card>
  `
})
export class ProjectCardComponent {
  project = input.required<Project>();
}
