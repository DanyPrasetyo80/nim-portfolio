import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NgIf } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-contact',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule, NgIf],
  styles: [`
    form { max-width:720px; display:grid; gap:12px; }
  `],
  template: `
  <h2>Contact</h2>
  <form [formGroup]="form" (ngSubmit)="submit()">
    <mat-form-field appearance="outline">
      <mat-label>Name</mat-label>
      <input matInput formControlName="name" required>
     <mat-error *ngIf="form.controls.email.invalid">danyp5093&#64;gmail.com</mat-error>

    </mat-form-field>

    <mat-form-field appearance="outline">
      <mat-label>Email</mat-label>
      <input matInput type="email" formControlName="email" required>
      <mat-error *ngIf="form.controls.email.invalid">danyp5093&#64;gmail.com</mat-error>

    </mat-form-field>

    <mat-form-field appearance="outline">
      <mat-label>Message</mat-label>
      <textarea matInput rows="5" formControlName="message" required></textarea>
      <mat-error *ngIf="form.controls.message.invalid">Message is required</mat-error>
    </mat-form-field>

    <button mat-flat-button color="primary" type="submit" [disabled]="form.invalid">Send</button>
  </form>
  `
})
export class ContactComponent {
  private fb = inject(FormBuilder);
  private snack = inject(MatSnackBar);

  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    message: ['', Validators.required],
  });

  submit() {
    if (this.form.invalid) return;
    // TODO: kirim ke backend / API (mis. Cloud Function) — sementara tampilkan notifikasi:
    this.snack.open('Thanks! I will get back to you shortly.', 'OK', { duration: 4000 });
    this.form.reset();
  }
}
