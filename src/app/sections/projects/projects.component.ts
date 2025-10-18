import { Component, signal } from '@angular/core';
import { NgFor } from '@angular/common';
import { ProjectCardComponent } from '../../shared/components/project-card/project-card.component';
import { Project } from '../../shared/models/project';

@Component({
  standalone: true,
  selector: 'app-projects',
  imports: [NgFor, ProjectCardComponent],
  styles: [`
    h2 { font-size: clamp(24px, 3vw, 36px); margin: 24px 0; }
    .grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap:16px; }
  `],
  template: `
  <h2>Featured Projects</h2>
  <div class="grid">
    <app-project-card *ngFor="let p of projects()" [project]="p" />
  </div>
  `
})
export class ProjectsComponent {
  projects = signal<Project[]>([
    {  title: 'Tiket Tribun Futsal',
    summary: 'Website pemesanan tiket event futsal dengan fitur kategori tiket, konfirmasi pembayaran, laporan, dan QR code e-ticket.',
    tags: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    link: 'https://example.com/tiket-tribun-futsal',
    repo: 'https://github.com/danyprasetyo/tiket-tribun-futsal',
    cover: 'https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?q=80&w=1200&auto=format&fit=crop'

    },
    {  title: 'Website BEM Polinema PSDKU Lumajang',
    summary: 'Website organisasi BEM dengan profil, struktur, kementerian, dokumentasi kegiatan, kontak, dan pendaftaran anggota baru.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    link: 'https://example.com/bem-polinema',
    repo: 'https://github.com/danyprasetyo/bem-polinema',
    cover: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop'
    },
    {  title: 'Sistem Informasi Data Program Studi',
    summary: 'CRUD data program studi kampus dengan relasi tabel dosen, mahasiswa, dan jadwal perkuliahan.',
    tags: ['Laravel', 'MySQL', 'Bootstrap'],
    link: 'https://example.com/data-prodi',
    repo: 'https://github.com/danyprasetyo/data-prodi',
    cover: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop'
    },
    {  title: 'Sistem Informasi Laundry',
    summary: 'Aplikasi manajemen laundry berbasis web dengan fitur transaksi, pelanggan, layanan, dan laporan keuangan.',
    tags: ['PHP', 'MySQL', 'AdminLTE'],
    link: 'https://example.com/laundry-system',
    repo: 'https://github.com/danyprasetyo/laundry-system',
    cover: 'https://images.unsplash.com/photo-1560347876-aeef00ee58a1?q=80&w=1200&auto=format&fit=crop'
    },
    { title: 'Nararya Ethnic Percussion Website',
    summary: 'Website resmi grup band lokal Lumajang “Nararya Ethnic Percussion” berisi profil anggota, galeri, jadwal tampil, dan kontak pemesanan.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    link: 'https://example.com/nararya-ethnic-percussion',
    repo: 'https://github.com/danyprasetyo/nararya-website',
    cover: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop'
    },
    { title: 'Sistem Informasi Rental Mobil',
    summary: 'Aplikasi web untuk booking dan manajemen rental mobil dengan konfirmasi admin dan laporan pembayaran otomatis.',
    tags: ['Laravel', 'MySQL', 'Bootstrap'],
    link: 'https://example.com/rental-mobil',
    repo: 'https://github.com/danyprasetyo/rental-mobil',
    cover: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop'
    },


  ]);
}
