import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'defectAge',
  pure: true
})
export class DefectAgePipe implements PipeTransform {
  transform(
      value: string | null | undefined,
      format: 'long' | 'short' = 'long',
      today: Date = new Date()
  ): string {

    console.count('DefectAgePipe executed')

    if (!value) {
      return 'Unknown';
    }

    const createdDate = new Date(value);

    if (Number.isNaN(createdDate.getTime()) ||
        Number.isNaN(today.getTime())) {
      return 'Invalid date';
    }

    const createdDay = Date.UTC(
      createdDate.getUTCFullYear(),
      createdDate.getUTCMonth(),
      createdDate.getUTCDate()
    );

    const currentDay = Date.UTC(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );

    const millisecondsPerDay = 1000 * 60 * 60 * 24;

    const days = Math.floor(
      (currentDay - createdDay) / millisecondsPerDay
    );

    if (days < 0) {
      return 'Future date';
    }
    if(format === 'short'){
      return `${days}d`;
    }

    if (days === 0) {
      return 'Today';
    }

    if (days === 1) {
      return 'Yesterday';
    }

    return `${days} days ago`;
  }
}
