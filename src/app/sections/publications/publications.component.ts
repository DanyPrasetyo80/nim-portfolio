import { Component, inject } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { map } from 'rxjs/operators';

type Pub = {
  year: number;
  title: string;
  venue: string;
  authors: string[];
  doi?: string;
  link?: string;
  tags?: string[];
};

@Component({
  standalone: true,
  selector: 'app-publications',
  imports: [NgFor, AsyncPipe, MatCardModule, MatChipsModule, NgIf],
  styles: [`
    h2 { font-size: clamp(24px,3vw,36px); margin: 24px 0; }
    .stack { display: grid; gap: 12px; }
    .authors { opacity:.85 }
    .venue { opacity:.75; font-style: italic; }
  `],
  template: `
 <h2>Projects & Achievements</h2>
<div class="stack">
  <mat-card appearance="outlined">
    <mat-card-content>
      <div class="venue">Politeknik Negeri Malang • 2025</div>
      <div style="font-weight:600; margin:4px 0">
        Website Pemesanan Tiket Event Futsal “Tiket Tribun Futsal”
      </div>
      <div class="authors">Dany Prasetyo</div>
      <div style="margin-top:8px">
        <a href="https://github.com/danyprasetyo/tiket-tribun-futsal" target="_blank">Repository</a>
      </div>
      <mat-chip-set>
        <mat-chip>PHP</mat-chip>
        <mat-chip>MySQL</mat-chip>
        <mat-chip>Bootstrap</mat-chip>
      </mat-chip-set>
    </mat-card-content>
  </mat-card>

  <mat-card appearance="outlined">
    <mat-card-content>
      <div class="venue">Nararya Ethnic Percussion • 2024</div>
      <div style="font-weight:600; margin:4px 0">
        Website Profil Band Lokal Lumajang “Nararya Ethnic Percussion”
      </div>
      <div class="authors">Dany Prasetyo</div>
      <div style="margin-top:8px">
        <a href="https://github.com/danyprasetyo/nararya-website" target="_blank">Repository</a>
      </div>
      <mat-chip-set>
        <mat-chip>HTML</mat-chip>
        <mat-chip>CSS</mat-chip>
        <mat-chip>JavaScript</mat-chip>
      </mat-chip-set>
    </mat-card-content>
  </mat-card>

  <mat-card appearance="outlined">
    <mat-card-content>
      <div class="venue">Politeknik Negeri Malang • 2025</div>
      <div style="font-weight:600; margin:4px 0">
        Sistem Informasi Rental Mobil Berbasis Web
      </div>
      <div class="authors">Dany Prasetyo</div>
      <div style="margin-top:8px">
        <a href="https://github.com/danyprasetyo/rental-mobil" target="_blank">Repository</a>
      </div>
      <mat-chip-set>
        <mat-chip>Laravel</mat-chip>
        <mat-chip>MySQL</mat-chip>
        <mat-chip>Bootstrap</mat-chip>
      </mat-chip-set>
    </mat-card-content>
  </mat-card>

  <mat-card appearance="outlined">
    <mat-card-content>
      <div class="venue">Politeknik Negeri Malang • 2024</div>
      <div style="font-weight:600; margin:4px 0">
        Sistem Informasi Laundry Online
      </div>
      <div class="authors">Dany Prasetyo</div>
      <div style="margin-top:8px">
        <a href="https://github.com/danyprasetyo/laundry-system" target="_blank">Repository</a>
      </div>
      <mat-chip-set>
        <mat-chip>PHP</mat-chip>
        <mat-chip>MySQL</mat-chip>
        <mat-chip>AdminLTE</mat-chip>
      </mat-chip-set>
    </mat-card-content>
  </mat-card>

  <mat-card appearance="outlined">
    <mat-card-content>
      <div class="venue">Politeknik Negeri Malang • 2025</div>
      <div style="font-weight:600; margin:4px 0">
        Website BEM Polinema PSDKU Lumajang
      </div>
      <div class="authors">Dany Prasetyo</div>
      <div style="margin-top:8px">
        <a href="https://github.com/danyprasetyo/bem-polinema" target="_blank">Repository</a>
      </div>
      <mat-chip-set>
        <mat-chip>PHP</mat-chip>
        <mat-chip>HTML</mat-chip>
        <mat-chip>CSS</mat-chip>
        <mat-chip>JavaScript</mat-chip>
      </mat-chip-set>
    </mat-card-content>
  </mat-card>
</div>

  `
})
export class PublicationsComponent {
  private http = inject(HttpClient);
  pubs$ = this.http.get<Pub[]>('assets/publications.json')
    .pipe(map(list => list.sort((a,b) => b.year - a.year)));
}
