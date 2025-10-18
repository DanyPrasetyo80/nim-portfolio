import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-hero',
  imports: [MatButtonModule, RouterLink],
  styles: [`
    .hero { display:grid; gap:16px; align-items:center; padding-block:48px; }
    h1 { font-size: clamp(32px, 4vw, 56px); line-height:1.1; margin:0; }
    p { font-size: clamp(16px, 2vw, 20px); opacity:.85; }
    .cta { display:flex; gap:12px; flex-wrap:wrap; }
  `],
  template: `
<section class="hero">
  <h1>
    Halo, saya <span style="color: var(--mat-sys-primary)">Dany Prasetyo</span>.
  </h1>
  <p>
    Saya merupakan mahasiswa <strong>Politeknik Negeri Malang</strong> yang memiliki ketertarikan di bidang
    <strong>web development</strong> dan <strong>sistem informasi</strong>.
    Selain itu, saya juga memiliki hobi di dunia <strong>musik</strong> dan aktif sebagai anggota band
    <strong>Nararya Ethnic Percussion</strong> di Lumajang.<strong>dan bergabung di Bem Politeknik Negeri Malang </strong>kampus Lumajang.
  </p>
  <div class="cta">
    <a mat-flat-button color="primary" routerLink="/projects">Lihat Portofolio Saya</a>
    <a mat-stroked-button routerLink="/contact">Hubungi: +62 859-6722-6850</a>
  </div>
</section>


  `
})
export class HeroComponent {}
