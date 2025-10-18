import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  selector: 'app-resume',
  imports: [MatButtonModule],
  styles: [`
    .wrap { display:grid; gap:16px; }
    iframe { width:100%; height: 80vh; border: 1px solid rgba(0,0,0,.12); border-radius: 12px; }
    .cta { display:flex; gap:12px; flex-wrap:wrap; }
  `],
  template: `
  <h2>Resume</h2>
  <div class="wrap">
    <div class="cta">
      <a mat-flat-button color="primary" href="assets/CV.pdf" download>Download PDF</a>
      <button mat-stroked-button type="button" (click)="window.print()">Print</button>
    </div>
    <iframe src="assets/CV.pdf"></iframe>
  </div>
  `
})
export class ResumeComponent {
  window = window;
}
