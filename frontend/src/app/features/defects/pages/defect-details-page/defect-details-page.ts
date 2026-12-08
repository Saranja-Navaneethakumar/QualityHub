import { Component, inject, computed } from '@angular/core';

import { ActivatedRoute, RouterLink } from '@angular/router';

import { toSignal } from '@angular/core/rxjs-interop';

import { DefectService } from '../../../../core/services/defect-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-defect-details-page',
  imports: [RouterLink],
  templateUrl: './defect-details-page.html',
  styleUrl: './defect-details-page.scss'
})
export class DefectDetailsPage {

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly defectService =
    inject(DefectService);

  private readonly params = toSignal(
    this.route.paramMap,
    { requireSync: true }
  );

  private readonly defects = toSignal(
    this.defectService.defects$,
    { requireSync: true }
  );

  protected readonly defectId = computed(
    () => Number(this.params().get('id'))
  );

  protected readonly defect = computed(
    () => this.defects().find(
      d => d.id === this.defectId()
    )
  );

  protected deleteDefect(id: number): void {

    const confirmed = window.confirm(
      'Are you sure you want to delete this defect?'
    );

    if (!confirmed) return;

    this.defectService.deleteDefect(id);

    this.router.navigate(['/defects']);

  }

}