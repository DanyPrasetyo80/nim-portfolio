import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layout/layout.component').then(m => m.LayoutComponent),
    children: [
      { path: '', loadComponent: () => import('./sections/hero/hero.component').then(m => m.HeroComponent), title: 'Home — Your Name' },
      { path: 'projects', loadComponent: () => import('./sections/projects/projects.component').then(m => m.ProjectsComponent), title: 'Projects — Your Name' },
      { path: 'about', loadComponent: () => import('./sections/about/about.component').then(m => m.AboutComponent), title: 'About — Your Name' },
      { path: 'contact', loadComponent: () => import('./sections/contact/contact.component').then(m => m.ContactComponent), title: 'Contact — Your Name' },

      // Bonus pages
      { path: 'experience', loadComponent: () => import('./sections/experience/experience.component').then(m => m.ExperienceComponent), title: 'Experience — Your Name' },
      { path: 'blog', loadComponent: () => import('./sections/blog/blog.component').then(m => m.BlogComponent), title: 'Blog — Your Name' },
      { path: 'publications', loadComponent: () => import('./sections/publications/publications.component').then(m => m.PublicationsComponent), title: 'Publications — Your Name' },
      { path: 'resume', loadComponent: () => import('./sections/resume/resume.component').then(m => m.ResumeComponent), title: 'Resume — Your Name' },
    ]
  },
  { path: '', redirectTo: '/', pathMatch: 'full' }
];
