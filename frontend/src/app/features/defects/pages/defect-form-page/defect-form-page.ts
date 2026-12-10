import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DefectApiService } from '../../../../core/services/defect-api';
import { DefectSeverity, DefectStatus } from '../../../../core/models/defect.model';
import { validate } from '@angular/forms/signals';
import { DefectStore } from '../../../../core/store/defect.store';
import { CreateDefectRequest } from '../../../../core/models/defect.model';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-defect-form-page',
  styleUrl: './defect-form-page.scss',
  templateUrl: './defect-form-page.html',
})
export class DefectFormPage {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(DefectApiService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly idParam = this.route.snapshot.paramMap.get('id');
  protected readonly isEditMode = this.idParam !== null;
  private readonly defectId = Number(this.idParam);
  // protected readonly existingDefect = this.isEditMode ? this.defectService.getDefectById(this.defectId) : undefined;
  protected readonly store = inject(DefectStore);
  protected readonly loadingDefect = signal(this.isEditMode);
  protected readonly loadError = signal<string | null>(null);
  protected readonly defectForm = this.fb.nonNullable.group({
    title: [
      '',
      [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(100)
      ]
    ],
    description: [
      '',
      [
        Validators.required,
        Validators.minLength(10)
      ]
    ],
    severity: [
      'Medium' as DefectSeverity,
      Validators.required

    ],

    status: [
      'Open' as DefectStatus,
      Validators.required
    ],
    assignedTo: [
      '',
      Validators.required
    ]
  });

  constructor() {

    if (this.isEditMode) {

      this.api.getById(this.defectId).subscribe({

        next: defect => {

          this.defectForm.patchValue({
            title: defect.title,
            description: defect.description,
            severity: defect.severity,
            status: defect.status,
            assignedTo: defect.assignedTo
          });

          this.loadingDefect.set(false);
        },

        error: error => {
          console.error('Failed to load defect:', error);

          this.loadError.set('Failed to load defect.');
          this.loadingDefect.set(false);
        }

      });

    }

}

  // protected save(): void {

  //   if (this.form.invalid) {
  //     this.form.markAllAsTouched();
  //     return;
  //   }

  //   const defect = this.form.getRawValue();

  //   if (this.isEditMode) {

  //     if (!this.existingDefect) return;

  //     this.defectService.updateDefect(
  //       this.defectId,
  //       defect
  //     );

  //   } else {

  //     this.defectService.createDefect(defect);

  //   }

  //   this.router.navigate(['/defects']);

  // }

  protected async onSubmit(): Promise<void> {

  if (this.loadingDefect() || this.loadError()) {
    return;
  }

  if (this.defectForm.invalid) {
    this.defectForm.markAllAsTouched();
    return;
  }

  const request =
    this.defectForm.getRawValue() as CreateDefectRequest;

  const success = this.isEditMode
    ? await this.store.updateDefect(this.defectId, request)
    : await this.store.createDefect(request);

  if (success) {
    await this.router.navigate(['/defects']);
  }
}
}
