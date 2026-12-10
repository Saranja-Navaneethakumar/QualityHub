import { Component, inject, computed } from '@angular/core';
// import { toSignal } from '@angular/core/rxjs-interop';
import { DashboardStats } from '../../components/dashboard-stats/dashboard-stats';
import { DefectStore } from '../../../../core/store/defect.store';

@Component({
  imports: [DashboardStats],
  selector: 'app-dashboard-page',
  styleUrl: './dashboard-page.scss',
  templateUrl: './dashboard-page.html',
})
export class DashboardPage {

  protected readonly store = inject(DefectStore);

  protected readonly defects = this.store.defects;

  protected readonly totalDefects = this.store.totalDefects;

  protected readonly openDefects = this.store.openDefects;

  protected readonly inProgressDefects = this.store.inProgressDefects;

  protected readonly resolvedDefects =  this.store.resolvedDefects;

  protected readonly resolutionRate = this.store.resolutionRate;

  //Using Services
  // private readonly defectService =
  //   inject(DefectService);

  // protected readonly defects = toSignal(
  //   this.defectService.defects$,
  //   { requireSync: true }
  // );

  // protected readonly totalDefects = computed(
  //   () => this.defects().length
  // );

  // protected readonly openDefects = computed(
  //   () => this.defects().filter(
  //     d => d.status === 'Open'
  //   ).length
  // );

  // protected readonly inProgressDefects = computed(
  //   () => this.defects().filter(
  //     d => d.status === 'In Progress'
  //   ).length
  // );

  // protected readonly resolvedDefects = computed(
  //   () => this.defects().filter(
  //     d => d.status === 'Resolved'
  //   ).length
  // );

  // protected readonly resolutionRate = computed(
  //   () => this.totalDefects() === 0
  //     ? 0
  //     : this.resolvedDefects() / this.totalDefects()
  // );
}
