import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DefectService } from '../../../../core/services/defect-service';
import { DefectSeverity, DefectStatus } from '../../../../core/models/defect.model';
import { validate } from '@angular/forms/signals';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-defect-form-page',
  styleUrl: './defect-form-page.scss',
  templateUrl: './defect-form-page.html',
})
export class DefectFormPage {
  private readonly fb = inject(FormBuilder);
  private readonly defectService = inject(DefectService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly idParam = this.route.snapshot.paramMap.get('id');
  protected readonly isEditMode = this.idParam !== null;
  private readonly defectId = Number(this.idParam);
  protected readonly existingDefect = this.isEditMode ? this.defectService.getDefectById(this.defectId) : undefined;
  protected readonly form = this.fb.nonNullable.group({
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

  constructor () {
    if(this.existingDefect){
      this.form.patchValue(this.existingDefect)
    }
  }

  protected save(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const defect = this.form.getRawValue();

    if (this.isEditMode) {

      if (!this.existingDefect) return;

      this.defectService.updateDefect(
        this.defectId,
        defect
      );

    } else {

      this.defectService.createDefect(defect);

    }

    this.router.navigate(['/defects']);

  }
}
