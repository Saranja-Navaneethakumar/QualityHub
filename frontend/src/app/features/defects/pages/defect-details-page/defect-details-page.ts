import { Component, inject, computed } from '@angular/core';

import {
  ActivatedRoute,
  RouterLink,
  Router
} from '@angular/router';

import { toSignal } from '@angular/core/rxjs-interop';

import { DefectStore } from '../../../../core/store/defect.store';

@Component({
  selector: 'app-defect-details-page',
  imports: [RouterLink],
  templateUrl: './defect-details-page.html',
  styleUrl: './defect-details-page.scss'
})
export class DefectDetailsPage {

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly store = inject(DefectStore);

  private readonly params = toSignal(
    this.route.paramMap,
    { requireSync: true }
  );

  protected readonly defectId = computed(
    () => Number(this.params().get('id'))
  );

  protected readonly defect = computed(() =>
    this.store.defects().find(
      d => d.id === this.defectId()
    )
  );

  protected async onDeleteDefect(id: number): Promise<void> {

    const confirmed = window.confirm(
      'Are you sure you want to delete this defect?'
    );

    if (!confirmed) return;

    const success = await this.store.deleteDefect(id);

    if (success) {
      await this.router.navigate(['/defects']);
    }
  }
}