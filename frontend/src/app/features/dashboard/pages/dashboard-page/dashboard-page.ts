import { Component, inject, computed } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DefectService } from '../../../../core/services/defect-service';
import { DashboardStats } from '../../components/dashboard-stats/dashboard-stats';

@Component({
  imports: [DashboardStats],
  selector: 'app-dashboard-page',
  styleUrl: './dashboard-page.scss',
  templateUrl: './dashboard-page.html',
})
export class DashboardPage {

  private readonly defectService =
    inject(DefectService);

  protected readonly defects = toSignal(
    this.defectService.defects$,
    { requireSync: true }
  );

  protected readonly totalDefects = computed(
    () => this.defects().length
  );

  protected readonly openDefects = computed(
    () => this.defects().filter(
      d => d.status === 'Open'
    ).length
  );

  protected readonly inProgressDefects = computed(
    () => this.defects().filter(
      d => d.status === 'In Progress'
    ).length
  );

  protected readonly resolvedDefects = computed(
    () => this.defects().filter(
      d => d.status === 'Resolved'
    ).length
  );

  protected readonly resolutionRate = computed(
    () => this.totalDefects() === 0
      ? 0
      : this.resolvedDefects() / this.totalDefects()
  );
}
