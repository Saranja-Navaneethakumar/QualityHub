import { DatePipe, NgClass, NgStyle, UpperCasePipe } from '@angular/common';
import { Component, input, output,
  OnInit, OnChanges, SimpleChanges, AfterViewInit, OnDestroy
 } from '@angular/core';
import { Defect, DefectStatus, DefectStatusChange } from '../../../../core/models/defect.model';
import { DefectHighlight } from '../../../../shared/directives/defect-highlight';
import { DefectAgePipe } from '../../../../shared/pipes/defect-age-pipe';
import { RouterLink } from '@angular/router';

@Component({
  imports: [NgClass, NgStyle, DatePipe, UpperCasePipe,
    DefectHighlight, DefectAgePipe, RouterLink
  ],
  selector: 'app-defect-table',
  styleUrl: './defect-table.scss',
  templateUrl: './defect-table.html',
})
export class DefectTable implements OnInit, OnChanges, AfterViewInit, OnDestroy {
  readonly defects = input.required<Defect[]>();

  readonly currentDate = input.required<Date>();
  readonly deleteRequested = output<number>();

  readonly statusChanged = output<DefectStatusChange>();

  protected onStatusChange(
    id:number, event:Event
  ):void {
    const select = event.target as HTMLSelectElement;
    const status = select.value as DefectStatus;
    this.statusChanged.emit({
      id:id, status:status
    });
  }

  constructor(){
    console.log ('1. Constructor')
  }
  ngOnChanges(changes: SimpleChanges): void {
    console.log('2. ngOnCHanges', changes)
  }
  ngOnInit(): void {
    console.log ('3. ngOnInit')
  }
  ngAfterViewInit(): void {
    console.log('4. ngAfterViewInit')
  }
  ngOnDestroy(): void {
    console.log('5. ngOnDestroy')
  }
}
