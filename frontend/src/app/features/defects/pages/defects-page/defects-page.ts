import { Component, signal, computed, effect, DestroyRef, inject, viewChild, output } from '@angular/core';
import { NgClass, NgStyle, DatePipe, UpperCasePipe,PercentPipe } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { DefectHighlight } from '../../../../shared/directives/defect-highlight'; 
import { DefectAgePipe } from '../../../../shared/pipes/defect-age-pipe';
import { DashboardStats } from '../../../dashboard/components/dashboard-stats/dashboard-stats';
import { DefectTable } from '../../components/defect-table/defect-table';
import { Defect, DefectStatus, DefectStatusChange, SeverityFilter, StatusFilter } from '../../../../core/models/defect.model';
import { DefectFilter } from '../../components/defect-filter/defect-filter';
import { DefectService } from '../../../../core/services/defect-service';
import { RouterLink } from '@angular/router';
import { DefectStore } from '../../../../core/store/defect.store';

import { debounceTime, distinctUntilChanged, map } from 'rxjs';

@Component({
  imports: [RouterOutlet, FormsModule, NgClass, 
    NgStyle, DatePipe, UpperCasePipe, PercentPipe, DefectHighlight,
    DefectAgePipe, DashboardStats, DefectTable, DefectFilter, RouterLink],
  selector: 'app-defects-page',
  styleUrl: './defects-page.scss',
  templateUrl: './defects-page.html',
})
export class DefectsPage {

  constructor(){
   
    const timerId = setInterval(() => {

    const now = new Date();

      if (
        now.toDateString() !==
        this.currentDate().toDateString()
      ) {
        this.currentDate.set(now);
      }

    }, 60_000);
    this.destroyRef.onDestroy(() => {
        clearInterval(timerId);
      });
  }
  protected readonly title = signal('Qualityhub');
  protected readonly subtitle = signal('Software Quality Management Platform')
  private readonly defectService = inject(DefectService)
  protected readonly store = inject(DefectStore);
  protected readonly defects = this.store.defects;
  protected readonly hasCriticalDefects = this.store.hasCriticalDefects;
  // protected readonly defects = toSignal(this.defectService.defects$, { requireSync: true });
  protected readonly currentDate = signal<Date>(new Date());

  private readonly destroyRef  = inject(DestroyRef);

  protected readonly searchTerm = signal('');

  protected readonly debouncedSearchTerm = toSignal(
    toObservable(this.searchTerm).pipe(
      map(value => value.trim().toLowerCase()),
      debounceTime(300),
      distinctUntilChanged()
    ),
    { initialValue: '' }
  );

  protected readonly selectedSeverity = signal<SeverityFilter>('All')
  protected readonly selectedStatus= signal<StatusFilter>('All')

  private readonly defectFilter = viewChild(DefectFilter);

  
  protected readonly totalDefects = computed(
    () => this.defects().length
  );

  protected readonly openDefects = computed(
  () => this.defects().filter(
    defect => defect.status === 'Open'
  ).length
  );

  protected readonly inProgressDefects = computed(
    ()=> this.defects().filter(
      defect => defect.status === 'In Progress'
    ).length
  ) 
  protected readonly resolvedDefects = computed(
    ()=> this.defects().filter(
      defect => defect.status === 'Resolved'
    ).length
  )

  protected readonly resolutionRate = computed(()=>{
    const total = this.totalDefects();
     return total === 0
    ? 0
    : this.resolvedDefects() / total;

  });

  // protected hasCriticalDefects = computed(
  //   ()=> this.defects().some(
  //     defect => defect.severity === 'Critical'
  //     && defect.status !== 'Resolved'
  //     && defect.status !== 'Closed'
  //   )
  // )

  protected readonly filteredDefects = computed(()=> {
    const search = this.debouncedSearchTerm();
    const severity = this.selectedSeverity();
    const status = this.selectedStatus();

    return this.defects().filter(defect=> {
      const matchesSearch = defect.title.toLocaleLowerCase().includes(search);
      const matchSeverity = severity === 'All' || defect.severity === severity;
      const matchStatus = status === 'All' || defect.status === status;
      return(matchesSearch && matchSeverity && matchStatus);
    });
  });
 
  protected updateDefectStatus (
    id:number, status: DefectStatus
  ): void {
    this.defectService.updateDefectStatus(id, status)
  }

  protected onDefectsStatusChanged(
   event:DefectStatusChange
  ):void {
    this.store.updateDefectStatus({id:event.id, status:event.status});
  }

  // private loadDefects(): Defect[]{
  //   try{
  //     const savedDefects = localStorage.getItem(
  //       'qualityhub-defects'
  //     );
  //     if(savedDefects){
  //       return JSON.parse(savedDefects) as Defect[];
  //     }
  //   } catch(error){
  //     console.error('Failed to load defects:', error);
  //   }
  //   return MOCK_DEFECTS;
  // }

  protected focusDefectSearch(): void {
    this.defectFilter()?.focusSearch();
  }

  protected async onDeleteDefect(id: number): Promise<void> {

    const confirmed = window.confirm(
      'Are you sure you want to delete this defect?'
    );

    if (!confirmed) return;

    await this.store.deleteDefect(id);
  }
}
