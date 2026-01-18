import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';
import { SessionService } from '../../services/session.service';
import { CreateSessionRequest } from '../../models/session.model';

@Component({
  selector: 'app-session-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCardModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './session-form.component.html',
  styleUrl: './session-form.component.css'
})
export class SessionFormComponent {
  sessionForm: FormGroup;
  isSubmitting = false;
value = 'Clear me';
  constructor(
    private fb: FormBuilder,
    private sessionService: SessionService,
    private snackBar: MatSnackBar
  ) {
    this.sessionForm = this.fb.group({
      presenterName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      topic: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      presentationDate: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.sessionForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      const formValue = this.sessionForm.value;
      const request: CreateSessionRequest = {
        presenterName: formValue.presenterName,
        email: formValue.email,
        topic: formValue.topic,
        description: formValue.description,
        presentationDate: formValue.presentationDate
      };

      this.sessionService.createSession(request).subscribe({
        next: () => {
          // Show success message
          this.snackBar.open('🎉 Session created successfully!', 'Close', {
            duration: 4000,
            horizontalPosition: 'end',
            verticalPosition: 'top',
            panelClass: ['success-snackbar']
          });

          // Reset form and state
          this.sessionForm.reset();
          this.isSubmitting = false;
        },
        error: (error) => {
          console.error('Error creating session:', error);
          this.snackBar.open('❌ Failed to create session. Please try again.', 'Close', {
            duration: 4000,
            horizontalPosition: 'end',
            verticalPosition: 'top',
            panelClass: ['error-snackbar']
          });
          this.isSubmitting = false;
        }
      });
    }
  }

  getErrorMessage(fieldName: string): string {
    const field = this.sessionForm.get(fieldName);
    if (field?.hasError('required')) {
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
    }
    if (field?.hasError('email')) {
      return 'Please enter a valid email address';
    }
    if (field?.hasError('minlength')) {
      const minLength = field.errors?.['minlength']?.requiredLength;
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least ${minLength} characters`;
    }
    return '';
  }
}
