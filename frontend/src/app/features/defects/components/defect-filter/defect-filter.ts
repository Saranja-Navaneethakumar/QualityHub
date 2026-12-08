import { Component, model, viewChild, ElementRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SeverityFilter, StatusFilter } from '../../../../core/models/defect.model';

@Component({
  imports: [FormsModule],
  selector: 'app-defect-filter',
  styleUrl: './defect-filter.scss',
  templateUrl: './defect-filter.html',
})
export class DefectFilter {

  readonly searchTerm = model<string>('');

  readonly selectedSeverity = model<SeverityFilter>('All');

  readonly selectedStatus = model<StatusFilter>('All');

  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>(
    'searchInput'
  );

  protected clearFilters():void {
    this.searchTerm.set('')
    this.selectedSeverity.set('All');
    this.selectedStatus.set('All');

  }

  focusSearch(): void {
    this.searchInput()?.nativeElement.focus();
  }
}
