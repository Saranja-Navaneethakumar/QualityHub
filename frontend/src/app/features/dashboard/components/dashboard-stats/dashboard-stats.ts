import { Component, input, viewChildren, effect } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { Card } from '../../../../shared/component/card/card';

@Component({
  imports: [PercentPipe, Card],
  selector: 'app-dashboard-stats',
  styleUrl: './dashboard-stats.scss',
  templateUrl: './dashboard-stats.html',
})
export class DashboardStats {

  readonly totalDefects = input.required<number>();

  // @Input({required:true}) totalDefects!:number;
  readonly openDefects = input.required<number>();

  readonly inProgressDefects = input.required<number>();

  readonly resolvedDefects = input.required<number>();

  readonly resolutionRate = input.required<number>();

  private readonly cards = viewChildren(Card);

  constructor() {

    effect(() => {

      console.log(
        'Dashboard cards:',
        this.cards().length
      );

    });

  }
}
